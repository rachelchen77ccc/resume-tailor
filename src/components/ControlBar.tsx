"use client";

import type { TailoringStyle, Industry, ModelMode } from "@/lib/types";

interface Props {
  style: TailoringStyle;
  industry: Industry;
  modelMode: ModelMode;
  onStyleChange: (s: TailoringStyle) => void;
  onIndustryChange: (i: Industry) => void;
  onModelModeChange: (m: ModelMode) => void;
  onSubmit: () => void;
  onReset: () => void;
  isLoading: boolean;
  canSubmit: boolean;
}

const STYLES: TailoringStyle[] = ["ATS-focused", "Balanced", "More concise"];
const INDUSTRIES: Industry[] = ["General", "Tech", "Finance", "Consulting", "Marketing", "Healthcare"];
const MODEL_MODES: ModelMode[] = ["Auto", "Economy", "Balanced"];
const MODEL_LABELS: Record<ModelMode, string> = { Auto: "Auto", Economy: "Economy", Balanced: "Balanced" };

const SELECT_STYLE = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23a68a64' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat" as const,
  backgroundPosition: "right 8px center",
};

export function ControlBar({ style, industry, modelMode, onStyleChange, onIndustryChange, onModelModeChange, onSubmit, onReset, isLoading, canSubmit }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-4 px-7 py-4 border-t border-[#d8c8b8] bg-[#e8ddd4]">
      {/* Style toggle */}
      <div className="flex items-center gap-3">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-[#a68a64]">Style</span>
        <div className="flex gap-0.5 bg-[#ede0d4] border border-[#d8c8b8] rounded-lg p-0.5">
          {STYLES.map((s) => (
            <button
              key={s}
              onClick={() => onStyleChange(s)}
              className={`text-xs px-3 py-1.5 rounded-md transition-all duration-200 ${
                style === s
                  ? "bg-[#656d4a] text-white font-semibold shadow-sm"
                  : "text-[#7f5539] hover:text-[#414833]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="h-5 w-px bg-[#d8c8b8] hidden sm:block" />

      <div className="flex items-center gap-3">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-[#a68a64]">Industry</span>
        <select
          value={industry}
          onChange={(e) => onIndustryChange(e.target.value as Industry)}
          className="text-xs bg-[#f5ede3] border border-[#d8c8b8] text-[#414833] rounded-md px-3 py-1.5 cursor-pointer hover:border-[#a68a64] transition-colors duration-150 appearance-none pr-6"
          style={SELECT_STYLE}
        >
          {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
        </select>
      </div>

      <div className="h-5 w-px bg-[#d8c8b8] hidden sm:block" />

      <div className="flex items-center gap-3">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-[#a68a64]">Model</span>
        <select
          value={modelMode}
          onChange={(e) => onModelModeChange(e.target.value as ModelMode)}
          className="text-xs bg-[#f5ede3] border border-[#d8c8b8] text-[#414833] rounded-md px-3 py-1.5 cursor-pointer hover:border-[#a68a64] transition-colors duration-150 appearance-none pr-6"
          style={SELECT_STYLE}
        >
          {MODEL_MODES.map((m) => <option key={m} value={m}>{MODEL_LABELS[m]}</option>)}
        </select>
      </div>

      <div className="flex-1" />

      <div className="flex items-center gap-3">
        <button
          onClick={onReset}
          className="text-xs px-4 py-2 rounded-lg border border-[#d8c8b8] text-[#a68a64] hover:text-[#7f5539] hover:border-[#a68a64] bg-[#f5ede3] transition-all duration-150"
        >
          Clear all
        </button>

        <button
          onClick={onSubmit}
          disabled={!canSubmit || isLoading}
          className={`flex items-center gap-2.5 text-sm font-semibold px-7 py-2.5 rounded-lg transition-all duration-200 ${
            canSubmit && !isLoading
              ? "bg-[#656d4a] text-white hover:bg-[#414833] active:scale-[0.98] shadow-[0_2px_8px_rgba(101,109,74,0.35)]"
              : "bg-[#e0d6ca] text-[#b8a898] cursor-not-allowed border border-[#d8c8b8]"
          }`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
              Tailoring…
            </>
          ) : (
            <>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
              Start Tailoring
            </>
          )}
        </button>
      </div>
    </div>
  );
}
