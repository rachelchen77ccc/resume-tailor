"use client";

import { useState } from "react";

export type TabId = "keywords" | "rewrite" | "final";

const TABS = [
  { id: "keywords" as TabId, label: "Keywords & Analysis" },
  { id: "rewrite" as TabId, label: "Bullet Rewrite" },
  { id: "final" as TabId, label: "Final Resume" },
];

interface Props {
  children: (activeTab: TabId) => React.ReactNode;
  defaultTab?: TabId;
}

export function ResultTabs({ children, defaultTab = "rewrite" }: Props) {
  const [active, setActive] = useState<TabId>(defaultTab);

  return (
    <div className="rounded-2xl border border-[#d8c8b8] bg-[#f5ede3] overflow-hidden shadow-[0_2px_16px_rgba(127,85,57,0.10)]">
      {/* Tab bar */}
      <div className="flex border-b border-[#d8c8b8] bg-[#e8ddd4] px-2 pt-2 gap-1">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`px-5 py-2.5 text-sm rounded-t-lg transition-all duration-200 border-b-2 -mb-px ${
              active === tab.id
                ? "bg-[#f5ede3] border-[#7f5539] text-[#414833] font-semibold"
                : "border-transparent text-[#a68a64] font-medium hover:text-[#7f5539] hover:bg-[#ede0d4]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div>{children(active)}</div>
    </div>
  );
}
