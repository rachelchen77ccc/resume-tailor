export type TailoringStyle = "ATS-focused" | "Balanced" | "More concise";
export type Industry = "Tech" | "Finance" | "Consulting" | "Marketing" | "Healthcare" | "General";
export type ModelMode = "Economy" | "Balanced" | "Auto";

export interface TailorRequest {
  resumeText: string;
  jdText: string;
  style: TailoringStyle;
  industry: Industry;
  modelMode: ModelMode;
  isRefinement?: boolean;
  previousResult?: string;      // Previous finalText for refinement
  refinementFeedback?: string;  // User's refinement instructions
}

export interface JdKeywords {
  keySkills: string[];           // max 4
  keyResponsibilities: string[]; // max 4
  atsTerms: string[];            // max 4
}

export interface TailoringNotes {
  jdFocus: string;
  strengthened: string[];
  insufficient: string[];
  suggestUserInput: string[];
}

export interface BulletPair {
  original: string;
  rewritten: string;
}

export interface ExperienceEntry {
  company: string;
  title: string;
  location: string;
  period: string;
  bullets: BulletPair[];
}

export interface TailorResult {
  jdKeywords: JdKeywords;
  tailoringNotes: TailoringNotes;
  rewrittenExperience: ExperienceEntry[];
  finalText: string;
}

export interface AppState {
  resumeText: string;
  jdText: string;
  style: TailoringStyle;
  industry: Industry;
  modelMode: ModelMode;
  refinementFeedback: string;
  isLoading: boolean;
  error: string | null;
  result: TailorResult | null;
}
