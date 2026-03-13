/**
 * Extracts the work experience section from a full resume text.
 * Supports common section names and handles edge cases gracefully.
 */

// Ordered by priority — more specific first
const EXPERIENCE_HEADERS = [
  "PRACTICAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "WORK EXPERIENCE",
  "INTERNSHIP EXPERIENCE",
  "RELEVANT EXPERIENCE",
  "EXPERIENCE",
];

// Common section headers that signal the END of the experience section
const OTHER_SECTION_HEADERS = [
  "EDUCATION",
  "SKILLS",
  "TECHNICAL SKILLS",
  "SUMMARY",
  "OBJECTIVE",
  "PROJECTS",
  "AWARDS",
  "CERTIFICATIONS",
  "PUBLICATIONS",
  "VOLUNTEER",
  "INTERESTS",
  "LANGUAGES",
  "REFERENCES",
  "ACTIVITIES",
  "LEADERSHIP",
  "HONORS",
];

export interface ExtractResult {
  text: string;
  sectionName: string;
  found: boolean;
}

export function extractExperienceSection(fullText: string): ExtractResult {
  if (!fullText?.trim()) {
    return { text: "", sectionName: "", found: false };
  }

  const lines = fullText.split("\n");

  // Find the start line of the experience section
  let startIndex = -1;
  let sectionName = "";

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim().toUpperCase();

    for (const header of EXPERIENCE_HEADERS) {
      // Match line that IS the header (possibly with colon or other punctuation)
      if (
        trimmed === header ||
        trimmed === header + ":" ||
        trimmed.startsWith(header + " ") ||
        trimmed.startsWith(header + ":")
      ) {
        startIndex = i;
        sectionName = lines[i].trim();
        break;
      }
    }
    if (startIndex !== -1) break;
  }

  if (startIndex === -1) {
    return { text: fullText, sectionName: "", found: false };
  }

  // Find the end line (start of next major section)
  let endIndex = lines.length;

  for (let i = startIndex + 1; i < lines.length; i++) {
    const trimmed = lines[i].trim().toUpperCase();
    if (!trimmed) continue;

    // Check if this line is a different major section header
    const isOtherSection = OTHER_SECTION_HEADERS.some(
      (h) =>
        trimmed === h ||
        trimmed === h + ":" ||
        trimmed.startsWith(h + " ") ||
        trimmed.startsWith(h + ":")
    );

    // Also check if it's another experience-type section (e.g., second experience block)
    const isExperienceSection = EXPERIENCE_HEADERS.some(
      (h) =>
        i !== startIndex &&
        (trimmed === h || trimmed === h + ":" || trimmed.startsWith(h + " "))
    );

    if (isOtherSection || isExperienceSection) {
      endIndex = i;
      break;
    }
  }

  const extracted = lines
    .slice(startIndex, endIndex)
    .join("\n")
    .trim();

  return {
    text: extracted,
    sectionName,
    found: true,
  };
}
