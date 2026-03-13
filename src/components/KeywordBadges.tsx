"use client";

import type { JdKeywords } from "@/lib/types";

interface Props {
  keywords: JdKeywords;
}

const CATEGORY_CONFIG = {
  keySkills: {
    label: "Key Skills",
    badge: "text-[#414833] border-[rgba(101,109,74,0.45)] bg-[rgba(101,109,74,0.10)]",
  },
  keyResponsibilities: {
    label: "Key Responsibilities",
    badge: "text-[#5c3317] border-[rgba(127,85,57,0.4)] bg-[rgba(127,85,57,0.10)]",
  },
  atsTerms: {
    label: "ATS Terms",
    badge: "text-[#614a34] border-[rgba(166,138,100,0.5)] bg-[rgba(166,138,100,0.15)]",
  },
};

export function KeywordBadges({ keywords }: Props) {
  const categories = Object.keys(CATEGORY_CONFIG) as (keyof typeof CATEGORY_CONFIG)[];
  const kw = keywords as unknown as Record<string, string[]>;
  const hasKeywords = categories.some((cat) => kw[cat]?.length > 0);

  if (!hasKeywords) return null;

  return (
    <div className="px-7 pt-6 pb-5 border-b border-[#e6d9ce]">
      <div className="flex items-center gap-2 mb-4">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#7f5539" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
          <line x1="7" y1="7" x2="7.01" y2="7" />
        </svg>
        <span className="text-xs font-semibold uppercase tracking-widest text-[#7f5539]">JD Keywords</span>
      </div>
      <div className="space-y-3.5">
        {categories.map((cat) => {
          const items = kw[cat];
          if (!items?.length) return null;
          const config = CATEGORY_CONFIG[cat];
          return (
            <div key={cat} className="flex flex-wrap items-start gap-2.5">
              <span className="text-xs text-[#a68a64] w-36 shrink-0 pt-0.5 font-medium">{config.label}</span>
              <div className="flex flex-wrap gap-2">
                {items.slice(0, 4).map((item) => (
                  <span
                    key={item}
                    className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${config.badge}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
