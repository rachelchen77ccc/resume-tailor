"use client";

import type { TailoringNotes as TailoringNotesType } from "@/lib/types";

interface Props {
  notes: TailoringNotesType;
}

function CheckIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="#656d4a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
      <polyline points="2 8 6 12 14 4" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="#a0522d" strokeWidth="2.5" strokeLinecap="round" className="shrink-0 mt-0.5">
      <line x1="3" y1="8" x2="13" y2="8" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="#7f5539" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
      <polyline points="6 3 11 8 6 13" />
    </svg>
  );
}

export function TailoringNotes({ notes }: Props) {
  return (
    <div className="px-7 pt-5 pb-6">
      <div className="flex items-center gap-2 mb-4">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#7f5539" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <span className="text-xs font-semibold uppercase tracking-widest text-[#7f5539]">Analysis</span>
      </div>

      <div className="space-y-5">
        {notes.jdFocus && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#a68a64] mb-1.5">JD Focus</p>
            <p className="text-sm text-[#414833] leading-relaxed">{notes.jdFocus}</p>
          </div>
        )}

        {notes.strengthened?.length > 0 && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#a68a64] mb-1.5">Strengthened</p>
            <ul className="space-y-1.5">
              {notes.strengthened.map((item, i) => (
                <li key={i} className="flex gap-2 text-sm text-[#414833]">
                  <CheckIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {notes.insufficient?.length > 0 && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#a68a64] mb-1.5">Limited by original info</p>
            <ul className="space-y-1.5">
              {notes.insufficient.map((item, i) => (
                <li key={i} className="flex gap-2 text-sm text-[#7f5539]">
                  <MinusIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {notes.suggestUserInput?.length > 0 && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#a68a64] mb-1.5">Suggested additions</p>
            <ul className="space-y-1.5">
              {notes.suggestUserInput.map((item, i) => (
                <li key={i} className="flex gap-2 text-sm text-[#5c3317]">
                  <ArrowRightIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
