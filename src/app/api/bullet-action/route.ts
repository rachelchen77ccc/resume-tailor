import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const MODEL = "claude-haiku-4-5-20251001";

const SYSTEM_PROMPT =
  "You are a resume expert. Return only the revised bullet text — no explanation, no preamble, no quotes, no markdown.";

export async function POST(req: NextRequest) {
  try {
    const { bullet, action, jdText, customInstruction } = (await req.json()) as {
      bullet: string;
      action: "shorter" | "rewrite";
      jdText?: string;
      customInstruction?: string;
    };

    if (!bullet || !action) {
      return NextResponse.json({ error: "Missing bullet or action" }, { status: 400 });
    }

    let userPrompt: string;
    if (action === "shorter") {
      userPrompt = `Make this resume bullet more concise while preserving its full meaning and all facts. Do not remove any substantive content — only trim filler words and redundant phrasing. Return only the revised bullet.\n\nBullet: ${bullet}`;
    } else {
      const instructionPrefix = customInstruction?.trim()
        ? `User instruction: ${customInstruction.trim()}\n\n`
        : "";
      userPrompt = `${instructionPrefix}Rewrite this resume bullet to be stronger and more impactful. Keep all facts intact. Use a concrete action verb. No buzzwords (no "leverage", "data-driven", "strategic", "synergy", etc.). Stay within 120% of the original length. Return only the revised bullet.\n\nBullet: ${bullet}${jdText ? `\n\nJob Description (for context — mirror relevant keywords naturally):\n${jdText.slice(0, 1500)}` : ""}`;
    }

    const message = await client.messages.create({
      model: MODEL,
      max_tokens: 256,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
    });

    const result =
      message.content[0].type === "text" ? message.content[0].text.trim() : "";

    return NextResponse.json({ result });
  } catch (err) {
    console.error("bullet-action error:", err);
    return NextResponse.json({ error: "Failed to process bullet action" }, { status: 500 });
  }
}
