import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT, buildUserPrompt, buildRefinementPrompt } from "@/lib/prompts";
import type { TailorRequest, TailorResult, ModelMode, ExperienceEntry } from "@/lib/types";

// ─── Model constants (edit here to update model IDs) ───────────────────────
const MODELS = {
  haiku: "claude-haiku-4-5-20251001",
  sonnet: "claude-sonnet-4-6",
} as const;

function selectModel(mode: ModelMode, isRefinement: boolean): string {
  if (mode === "Economy") return MODELS.haiku;
  if (mode === "Balanced") return MODELS.sonnet;
  // Auto: first-pass uses Haiku (cheap), refinement uses Sonnet (quality)
  return isRefinement ? MODELS.sonnet : MODELS.haiku;
}
// ───────────────────────────────────────────────────────────────────────────

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const body: TailorRequest = await req.json();
    const {
      resumeText,
      jdText,
      style,
      industry,
      modelMode = "Auto",
      isRefinement = false,
      previousResult,
      refinementFeedback,
    } = body;

    if (!resumeText?.trim()) {
      return NextResponse.json({ error: "Resume text is required." }, { status: 400 });
    }
    if (!jdText?.trim()) {
      return NextResponse.json({ error: "Job description is required." }, { status: 400 });
    }
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY is not configured." },
        { status: 500 }
      );
    }

    const model = selectModel(modelMode, isRefinement);
    console.log(`[tailor] model=${model} isRefinement=${isRefinement} mode=${modelMode}`);

    const userPrompt = isRefinement && previousResult && refinementFeedback
      ? buildRefinementPrompt(resumeText, jdText, previousResult, refinementFeedback, style, industry)
      : buildUserPrompt(resumeText, jdText, style, industry);

    const message = await client.messages.create({
      model,
      max_tokens: 4096,
      messages: [{ role: "user", content: userPrompt }],
      system: SYSTEM_PROMPT,
    });

    const responseText =
      message.content[0].type === "text" ? message.content[0].text : "";

    let result: TailorResult;
    try {
      const cleaned = responseText
        .replace(/^```json\s*/i, "")
        .replace(/```\s*$/i, "")
        .trim();
      result = JSON.parse(cleaned);
      // Normalize — guarantee all nested arrays exist regardless of what Claude returned
      result.jdKeywords = {
        keySkills: result.jdKeywords?.keySkills ?? [],
        keyResponsibilities: result.jdKeywords?.keyResponsibilities ?? [],
        atsTerms: result.jdKeywords?.atsTerms ?? [],
      };
      result.tailoringNotes = {
        jdFocus: result.tailoringNotes?.jdFocus ?? "",
        strengthened: result.tailoringNotes?.strengthened ?? [],
        insufficient: result.tailoringNotes?.insufficient ?? [],
        suggestUserInput: result.tailoringNotes?.suggestUserInput ?? [],
      };
      result.rewrittenExperience = (result.rewrittenExperience ?? []).map(
        (entry: ExperienceEntry) => ({ ...entry, bullets: entry.bullets ?? [] })
      );
      result.finalText = result.finalText ?? "";
    } catch {
      console.error("Failed to parse Claude response:", responseText);
      return NextResponse.json(
        { error: "AI returned an unexpected format. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(result);
  } catch (err: unknown) {
    console.error("Tailor API error:", err);
    const message =
      err instanceof Error ? err.message : "An unexpected error occurred.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
