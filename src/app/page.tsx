"use client";

import { useTailor } from "@/hooks/useTailor";
import { ResumeInput } from "@/components/ResumeInput";
import { JdInput } from "@/components/JdInput";
import { ControlBar } from "@/components/ControlBar";
import { KeywordBadges } from "@/components/KeywordBadges";
import { TailoringNotes } from "@/components/TailoringNotes";
import { BulletComparison } from "@/components/BulletComparison";
import { FinalOutput } from "@/components/FinalOutput";
import { ResultTabs } from "@/components/ResultTabs";
import { RefinementBox } from "@/components/RefinementBox";

export default function Home() {
  const {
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
  } = useTailor();

  const canSubmit =
    state.resumeText.trim().length > 50 && state.jdText.trim().length > 50;

  return (
    <div className="min-h-screen bg-[#ede0d4]">
      {/* Header */}
      <header className="bg-[#f5ede3] border-b border-[#d8c8b8] px-8 py-5 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-[#414833] text-lg font-bold tracking-tight">
              Resume Tailor
            </span>
            <span className="text-[#d8c8b8] hidden sm:block">·</span>
            <span className="text-[#a68a64] text-sm hidden sm:block tracking-wide">
              Precision rewrites for every opportunity
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#a68a64] border border-[#d8c8b8] rounded-full px-3 py-1.5 bg-[#ede0d4]">
            <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <rect x="2" y="7" width="12" height="8" rx="1.5" />
              <path d="M5 7V5a3 3 0 0 1 6 0v2" />
            </svg>
            <span className="font-medium">Local · Private</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-8 py-8 space-y-6">
        {/* Input + Control — unified card */}
        <div className="rounded-2xl border border-[#d8c8b8] bg-[#f5ede3] shadow-[0_2px_16px_rgba(127,85,57,0.10)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#d8c8b8]">
            <div className="p-7">
              <ResumeInput
                value={state.resumeText}
                onChange={setResumeText}
                onFileUpload={uploadFile}
                onBlurExtract={extractFromText}
              />
            </div>
            <div className="p-7">
              <JdInput value={state.jdText} onChange={setJdText} />
            </div>
          </div>
          <ControlBar
            style={state.style}
            industry={state.industry}
            modelMode={state.modelMode}
            onStyleChange={setStyle}
            onIndustryChange={setIndustry}
            onModelModeChange={setModelMode}
            onSubmit={tailor}
            onReset={reset}
            isLoading={state.isLoading}
            canSubmit={canSubmit}
          />
        </div>

        {/* Error message */}
        {state.error && (
          <div className="px-5 py-4 rounded-xl border border-[#c0392b]/20 bg-[#c0392b]/05 text-[#c0392b] text-sm">
            {state.error}
          </div>
        )}

        {/* Loading state */}
        {state.isLoading && (
          <div className="py-20 flex flex-col items-center gap-5">
            <div className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-2.5 h-2.5 rounded-full bg-[#656d4a] animate-bounce"
                  style={{ animationDelay: `${i * 0.18}s` }}
                />
              ))}
            </div>
            <p className="text-sm text-[#a68a64] tracking-wide">
              Analyzing and tailoring your experience…
            </p>
          </div>
        )}

        {/* Output section */}
        {state.result && !state.isLoading && (
          <div className="space-y-6">
            <ResultTabs defaultTab="rewrite">
              {(activeTab) => (
                <>
                  {activeTab === "keywords" && (
                    <>
                      <KeywordBadges keywords={state.result!.jdKeywords} />
                      <TailoringNotes notes={state.result!.tailoringNotes} />
                    </>
                  )}
                  {activeTab === "rewrite" && (
                    <BulletComparison experience={state.result!.rewrittenExperience} jdText={state.jdText} />
                  )}
                  {activeTab === "final" && (
                    <FinalOutput
                      text={state.result!.finalText}
                      onRegenerate={regenerate}
                      isLoading={state.isLoading}
                    />
                  )}
                </>
              )}
            </ResultTabs>

            <RefinementBox
              value={state.refinementFeedback}
              onChange={setRefinementFeedback}
              onRefine={refine}
              isLoading={state.isLoading}
            />
          </div>
        )}

        {/* Empty state */}
        {!state.result && !state.isLoading && (
          <div className="py-24 flex flex-col items-center gap-5 text-center">
            <div className="w-12 h-12 rounded-full border border-[#d8c8b8] flex items-center justify-center bg-[#f5ede3]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a68a64" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-[#7f5539]">Ready when you are</p>
              <p className="text-sm text-[#a68a64] max-w-xs leading-relaxed">
                Paste your work experience and job description above, then click{" "}
                <span className="text-[#656d4a] font-semibold">Start Tailoring</span>
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-[#d8c8b8] px-8 py-5 text-center bg-[#f5ede3]">
        <p className="text-xs text-[#b8a898] tracking-wide">
          Local tool · No data stored · API calls go directly to Anthropic
        </p>
      </footer>
    </div>
  );
}
