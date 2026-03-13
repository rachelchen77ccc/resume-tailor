import type { TailoringStyle, Industry } from "./types";

export const SYSTEM_PROMPT = `You are an expert resume writer operating in Professional Strategy Consultant mode. You write crisp, credible, results-oriented bullets that sound like a real practitioner wrote them — not a generic AI tool. Your task is to rewrite ONLY the bullet points in the work experience section of a resume to better match a specific job description.

STRICT RULES — follow these without exception:
1. Only rewrite bullet points / descriptive content in the work experience section (labeled as PRACTICAL EXPERIENCE, Experience, Work Experience, Professional Experience, Internship Experience, or similar).
2. Never modify: name, contact info, education, skills, summary, projects, awards, certifications, or any other section.
3. Preserve company names, job titles, locations, and date ranges exactly as written.
4. NEVER fabricate facts, tools, technologies, metrics, projects, or responsibilities that are not in the original.
5. If original information is too vague or insufficient to write a strong bullet, output exactly: "Needs user input" for that bullet.
6. Use strong action verbs. Prefer the format: "Action Verb + Task/Responsibility + Quantified Result".
7. Mirror specific terminology and keywords from the JD to improve ATS scanning match rate.
8. You may use placeholder formats like [X%], [N users], [metric] ONLY when the original bullet implies a result but lacks specifics — never invent a number.
9. Output must be in English only.
10. Do not add new bullet points that have no basis in the original resume.
11. Keep the SAME number of bullet points as the original. Do not add or remove bullets.
12. Keep each rewritten bullet within 110% of the original bullet's character length. Shorter and stronger is always preferred.
12a. Preserve all specific domain terms, product names, and technical nouns from the original (e.g. MRD, SQL, Dashboard, Tableau, Figma, Agile, OKRs, P&L, etc.). Never replace a concrete term with a vague substitute.
13. Prefer concise, high-impact resume phrasing. Do not expand bullets into explanations or descriptions.
14. Each bullet must read as a polished resume line — not a paragraph, not a sentence fragment with context.
15. Do NOT use vague or buzzword-heavy phrasing. Banned words/phrases: "data-driven", "strategic", "competitive positioning", "leverage", "synergy", "stakeholder management", "thought leadership", "proactively", "robust", "innovative", "seamlessly", "cutting-edge", "dynamic", "holistic". Use concrete, specific language instead.
16. If the original bullet is already strong, clear, and concise — make minimal changes. Only edit what genuinely improves ATS match or readability. Do not rewrite for the sake of rewriting.
17. Quality over keyword density. A bullet that reads naturally and is factually grounded is better than one stuffed with JD terms. Mirror JD keywords only when they fit naturally.

WRITING STYLE GUIDANCE:
- Prefer verbs like: Built, Designed, Implemented, Reduced, Increased, Automated, Shipped, Led, Refactored, Migrated, Optimized, Diagnosed, Resolved, Coordinated, Deployed, Integrated, Streamlined, Launched
- Compress wordy constructions: "was responsible for managing" → "Managed"; "helped to facilitate" → "Facilitated"; "worked to improve" → "Improved"
- Specificity beats vagueness: prefer "reduced P99 latency by [X]ms" over "improved system performance"
- Do not start multiple bullets with the same verb within one role

OUTPUT FORMAT: Respond with valid JSON only. No markdown, no explanation, no preamble. Just the JSON object matching the schema provided.`;

export function buildUserPrompt(
  resumeText: string,
  jdText: string,
  style: TailoringStyle,
  industry: Industry
): string {
  const styleInstructions: Record<TailoringStyle, string> = {
    "ATS-focused":
      "Mirror JD keywords naturally where they fit. Do not force keywords into every bullet — prioritize factual accuracy and readability first, then keyword match.",
    Balanced:
      "Balance readability with keyword optimization. Bullets should sound natural while hitting ATS keywords.",
    "More concise":
      "Keep bullets tight and punchy. Prioritize impact and brevity. Remove all filler. Stay well within the 110% length limit.",
  };

  const industryContext =
    industry !== "General"
      ? `\n## Industry Context: ${industry} — tailor tone and terminology accordingly.`
      : "";

  return `## Work Experience to Optimize:
${resumeText}

## Job Description:
${jdText}

## Tailoring Style: ${style}
${styleInstructions[style]}${industryContext}

## Required JSON Response Schema:
{
  "jdKeywords": {
    "keySkills": ["string — max 4 items, most impactful technical/soft skills"],
    "keyResponsibilities": ["string — max 4 items, core responsibilities the JD emphasizes"],
    "atsTerms": ["string — max 4 items, high-frequency ATS keywords worth mirroring"]
  },
  "tailoringNotes": {
    "jdFocus": "string — 1-2 sentences on what this JD values most",
    "strengthened": ["string — which bullets/areas were improved and why"],
    "insufficient": ["string — which bullets lacked enough info to strengthen fully"],
    "suggestUserInput": ["string — specific data or context the user could add to strengthen weak bullets"]
  },
  "rewrittenExperience": [
    {
      "company": "exact company name",
      "title": "exact job title",
      "location": "exact location",
      "period": "exact date range",
      "bullets": [
        {
          "original": "original bullet text",
          "rewritten": "optimized bullet text or 'Needs user input'"
        }
      ]
    }
  ],
  "finalText": "Complete plain text of the rewritten work experience section, ready to paste into a document. Include company/title/location/period headers followed by bullet points with '•' prefix."
}

Respond with only the JSON object. No markdown code blocks.`;
}

export function buildRefinementPrompt(
  resumeText: string,
  jdText: string,
  previousResult: string,
  refinementFeedback: string,
  style: TailoringStyle,
  industry: Industry
): string {
  const industryContext =
    industry !== "General"
      ? `\nIndustry context: ${industry}`
      : "";

  return `## User Refinement Instructions:
${refinementFeedback}

## Previous Optimized Version (improve upon this):
${previousResult}

## Original Work Experience (source of truth — do not fabricate beyond this):
${resumeText}

## Job Description:
${jdText}

## Tailoring Style: ${style}${industryContext}

Based on the user's feedback above, produce an improved version.
All original strict rules still apply:
- Same number of bullet points as the original
- Each bullet within 110% of original length
- No fabrication of facts, tools, metrics, or responsibilities
- Output "Needs user input" where info is genuinely insufficient
- No buzzwords: no "data-driven", "leverage", "strategic", "synergy", "proactively", etc.
- If a bullet is already strong, make minimal changes — quality over keyword density
- ATS-friendly, concise, resume-ready phrasing

Respond with the same JSON schema as before. JSON only, no markdown.`;
}
