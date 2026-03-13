"use client";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onRefine: () => void;
  isLoading: boolean;
}

export function RefinementBox({ value, onChange, onRefine, isLoading }: Props) {
  const canRefine = value.trim().length > 0 && !isLoading;

  return (
    <div className="rounded-2xl border border-[#d8c8b8] bg-[#f5ede3] shadow-[0_2px_16px_rgba(127,85,57,0.10)] overflow-hidden">
      <div className="px-7 pt-5 pb-4 border-b border-[#e6d9ce] bg-[#e8ddd4]">
        <div className="flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7f5539" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          <h3 className="text-sm font-semibold text-[#414833]">Refine Further</h3>
        </div>
        <p className="text-xs text-[#a68a64] mt-1 ml-5">
          Describe what to improve — tone, length, emphasis, specific bullets
        </p>
      </div>

      <div className="p-5 flex gap-4">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g. Make it shorter and punchier · More consulting tone · Preserve the SQL references · Less jargon"
          rows={3}
          className="flex-1 resize-none text-sm text-[#414833] bg-[#faf7f4] border border-[#d8c8b8] rounded-xl px-4 py-3 focus:border-[#a68a64] placeholder:text-[#b8a898] transition-colors leading-relaxed"
        />
        <button
          onClick={onRefine}
          disabled={!canRefine}
          className={`self-end shrink-0 flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 ${
            canRefine
              ? "bg-[#656d4a] text-white hover:bg-[#414833] active:scale-[0.98] shadow-[0_2px_8px_rgba(101,109,74,0.35)]"
              : "bg-[#e0d6ca] text-[#b8a898] border border-[#d8c8b8] cursor-not-allowed"
          }`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
              Refining…
            </>
          ) : (
            <>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 1 0 .49-3.1" />
              </svg>
              Refine Again
            </>
          )}
        </button>
      </div>
    </div>
  );
}
