"use client";

import { useState, useCallback } from "react";
import type { AppState, TailoringStyle, Industry, ModelMode, TailorResult } from "@/lib/types";
import { extractExperienceSection } from "@/lib/extractExperience";

const DEFAULT_STATE: AppState = {
  resumeText: "",
  jdText: "",
  style: "Balanced",
  industry: "General",
  modelMode: "Auto",
  refinementFeedback: "",
  isLoading: false,
  error: null,
  result: null,
};

async function callTailorApi(payload: object): Promise<TailorResult> {
  const res = await fetch("/api/tailor", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Tailoring failed");
  return data as TailorResult;
}

export function useTailor() {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);

  const setResumeText = useCallback((text: string) => {
    setState((s) => ({ ...s, resumeText: text }));
  }, []);

  const setJdText = useCallback((text: string) => {
    setState((s) => ({ ...s, jdText: text }));
  }, []);

  const setStyle = useCallback((style: TailoringStyle) => {
    setState((s) => ({ ...s, style }));
  }, []);

  const setIndustry = useCallback((industry: Industry) => {
    setState((s) => ({ ...s, industry }));
  }, []);

  const setModelMode = useCallback((modelMode: ModelMode) => {
    setState((s) => ({ ...s, modelMode }));
  }, []);

  const setRefinementFeedback = useCallback((refinementFeedback: string) => {
    setState((s) => ({ ...s, refinementFeedback }));
  }, []);

  // Upload file → parse → auto-extract experience section
  const uploadFile = useCallback(async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await fetch("/api/parse-file", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "File parse failed");

      const extracted = extractExperienceSection(data.text);
      const resumeText = extracted.found ? extracted.text : data.text;
      const notice = extracted.found
        ? null
        : "Could not identify a work experience section. Showing full resume — please edit to keep only your work experience.";

      setState((s) => ({ ...s, resumeText, error: notice }));
    } catch (err) {
      setState((s) => ({
        ...s,
        error: err instanceof Error ? err.message : "File upload failed",
      }));
    }
  }, []);

  // Extract experience from pasted text (call on blur)
  const extractFromText = useCallback((fullText: string) => {
    if (!fullText.trim()) return;
    const extracted = extractExperienceSection(fullText);
    if (extracted.found && extracted.text !== fullText) {
      setState((s) => ({ ...s, resumeText: extracted.text }));
    }
  }, []);

  const tailor = useCallback(async () => {
    setState((s) => ({ ...s, isLoading: true, error: null, result: null }));
    try {
      const result = await callTailorApi({
        resumeText: state.resumeText,
        jdText: state.jdText,
        style: state.style,
        industry: state.industry,
        modelMode: state.modelMode,
        isRefinement: false,
      });
      setState((s) => ({ ...s, isLoading: false, result }));
    } catch (err) {
      setState((s) => ({
        ...s,
        isLoading: false,
        error: err instanceof Error ? err.message : "An error occurred",
      }));
    }
  }, [state.resumeText, state.jdText, state.style, state.industry, state.modelMode]);

  // Refine: second-pass with user feedback, always uses Sonnet in Auto mode
  const refine = useCallback(async () => {
    if (!state.result) return;
    setState((s) => ({ ...s, isLoading: true, error: null }));
    try {
      const result = await callTailorApi({
        resumeText: state.resumeText,
        jdText: state.jdText,
        style: state.style,
        industry: state.industry,
        modelMode: state.modelMode,
        isRefinement: true,
        previousResult: state.result.finalText,
        refinementFeedback: state.refinementFeedback,
      });
      setState((s) => ({ ...s, isLoading: false, result }));
    } catch (err) {
      setState((s) => ({
        ...s,
        isLoading: false,
        error: err instanceof Error ? err.message : "An error occurred",
      }));
    }
  }, [state.resumeText, state.jdText, state.style, state.industry, state.modelMode, state.result, state.refinementFeedback]);

  const regenerate = useCallback(async () => {
    setState((s) => ({ ...s, isLoading: true, error: null, result: null }));
    try {
      const result = await callTailorApi({
        resumeText: state.resumeText,
        jdText: state.jdText,
        style: state.style,
        industry: state.industry,
        modelMode: state.modelMode,
        isRefinement: false,
      });
      setState((s) => ({ ...s, isLoading: false, result }));
    } catch (err) {
      setState((s) => ({
        ...s,
        isLoading: false,
        error: err instanceof Error ? err.message : "An error occurred",
      }));
    }
  }, [state.resumeText, state.jdText, state.style, state.industry, state.modelMode]);

  const reset = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  return {
    state,
    setResumeText,
    setJdText,
    setStyle,
    setIndustry,
    setModelMode,
    setRefinementFeedback,
    uploadFile,
    extractFromText,
    tailor,
    refine,
    regenerate,
    reset,
  };
}
