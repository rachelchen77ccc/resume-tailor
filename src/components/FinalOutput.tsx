"use client";

import { useState } from "react";

interface Props {
  text: string;
  onRegenerate: () => void;
  isLoading: boolean;
}

export function FinalOutput({ text, onRegenerate, isLoading }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="overflow-hidden">
      <div className="flex items-center justify-between px-7 py-4 border-b border-[#d8c8b8] bg-[#e8ddd4]">
        <div className="flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7f5539" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
          <span className="text-sm font-semibold text-[#414833]">Final Resume</span>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={onRegenerate}
            disabled={isLoading}
            className="flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-lg border border-[#d8c8b8] text-[#a68a64] hover:text-[#7f5539] hover:border-[#a68a64] bg-[#f5ede3] transition-all duration-150 disabled:opacity-40"
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 1 0 .49-3.1" />
            </svg>
            {isLoading ? "Regenerating…" : "Regenerate"}
          </button>
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 text-xs px-4 py-2 rounded-lg font-semibold transition-all duration-150 ${
              copied
                ? "bg-[#414833] text-white border border-[#414833]"
                : "bg-[#656d4a] text-white border border-[#656d4a] hover:bg-[#414833] shadow-[0_2px_8px_rgba(101,109,74,0.35)]"
            }`}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {copied
                ? <polyline points="20 6 9 17 4 12" />
                : <><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></>
              }
            </svg>
            {copied ? "Copied!" : "Copy all"}
          </button>
        </div>
      </div>

      <textarea
        readOnly
        value={text}
        className="w-full min-h-[340px] resize-y bg-[#faf7f4] text-[#414833] text-sm leading-relaxed p-7 focus:outline-none border-none"
      />
    </div>
  );
}
