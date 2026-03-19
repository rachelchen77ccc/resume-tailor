"use client";

import { useState, useEffect, useCallback } from "react";
import type { ExperienceEntry } from "@/lib/types";

interface Props {
  experience: ExperienceEntry[];
  jdText?: string;
}

interface BulletActionState {
  loading: boolean;
  action: "shorter" | "rewrite" | null;
}

function CopyButton({ getText }: { getText: () => string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(getText());
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <button
      onClick={handleCopy}
      title="Copy to clipboard"
      className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md border border-[#d8c8b8] text-[#a68a64] hover:text-[#656d4a] hover:border-[#656d4a] bg-white transition-all duration-150"
    >
      {copied ? (
        <>
          <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="2 8 6 12 14 4" />
          </svg>
          Copied
        </>
      ) : (
        <>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          Copy
        </>
      )}
    </button>
  );
}

export function BulletComparison({ experience, jdText }: Props) {
  const [localExperience, setLocalExperience] = useState<ExperienceEntry[]>(experience ?? []);
  const [bulletStates, setBulletStates] = useState<Record<string, BulletActionState>>({});
  const [bulletInstructions, setBulletInstructions] = useState<Record<string, string>>({});

  useEffect(() => {
    setLocalExperience(experience ?? []);
    setBulletStates({});
    setBulletInstructions({});
  }, [experience]);

  const runBulletAction = useCallback(
    async (ei: number, bi: number, action: "shorter" | "rewrite", customInstruction?: string) => {
      const key = `${ei}-${bi}`;
      const bullet = localExperience[ei]?.bullets[bi]?.rewritten;
      if (!bullet || bullet === "Needs user input") return;
      setBulletStates((prev) => ({ ...prev, [key]: { loading: true, action } }));
      try {
        const res = await fetch("/api/bullet-action", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ bullet, action, jdText, customInstruction }),
        });
        const data = await res.json();
        if (data.result) {
          setLocalExperience((prev) =>
            prev.map((entry, i) =>
              i !== ei ? entry : {
                ...entry,
                bullets: entry.bullets.map((b, j) =>
                  j !== bi ? b : { ...b, rewritten: data.result }
                ),
              }
            )
          );
        }
      } catch { /* silently fail */ }
      finally {
        setBulletStates((prev) => ({ ...prev, [key]: { loading: false, action: null } }));
      }
    },
    [localExperience, jdText]
  );

  return (
    <div className="p-6 space-y-5">
      {localExperience.map((entry, ei) => (
        <div key={ei} className="rounded-xl border border-[#d8c8b8] overflow-hidden bg-white shadow-[0_1px_6px_rgba(127,85,57,0.07)]">
          {/* Experience header */}
          <div className="px-6 py-4 bg-[#e8ddd4] border-b border-[#d8c8b8]">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="text-sm font-bold text-[#414833]">{entry.company}</span>
              <span className="text-xs text-[#c4ad98]">·</span>
              <span className="text-sm font-medium text-[#7f5539]">{entry.title}</span>
              {entry.location && (
                <>
                  <span className="text-xs text-[#c4ad98]">·</span>
                  <span className="text-xs text-[#a68a64]">{entry.location}</span>
                </>
              )}
              {entry.period && (
                <>
                  <span className="text-xs text-[#c4ad98]">·</span>
                  <span className="text-xs text-[#a68a64]">{entry.period}</span>
                </>
              )}
            </div>
          </div>

          {/* Column headers */}
          <div className="grid grid-cols-2 border-b border-[#e6d9ce]">
            <div className="px-6 py-2.5 bg-[#f0e8e0] border-r border-[#e6d9ce]">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#b8a898]">Original</span>
            </div>
            <div className="px-6 py-2.5 bg-[rgba(101,109,74,0.07)]">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#656d4a]">Optimized</span>
            </div>
          </div>

          {/* Bullet rows */}
          <div className="divide-y divide-[#ede8e2]">
            {entry.bullets.map((bullet, bi) => {
              const key = `${ei}-${bi}`;
              const bstate = bulletStates[key];
              const isLoading = bstate?.loading ?? false;
              const isNeedsInput = bullet.rewritten === "Needs user input";

              return (
                <div key={bi} className="grid grid-cols-2">
                  {/* Original */}
                  <div className="bg-[#f7f2ed] px-6 py-4 border-r border-[#e6d9ce]">
                    <p className="text-sm text-[#a68a64] leading-relaxed">{bullet.original}</p>
                  </div>

                  {/* Optimized */}
                  <div className="bg-[rgba(101,109,74,0.05)] border-l-[3px] border-[#656d4a] px-6 py-4 flex flex-col">
                    <p className={`text-sm leading-relaxed flex-1 ${isNeedsInput ? "text-[#a0522d] italic" : "text-[#414833]"}`}>
                      {isLoading
                        ? (bstate.action === "shorter" ? "Making it shorter…" : "Rewriting…")
                        : bullet.rewritten}
                    </p>
                    {!isNeedsInput && !isLoading && (
                      <>
                        <div className="flex gap-2 mt-3">
                          <CopyButton getText={() => localExperience[ei].bullets[bi].rewritten} />
                          <button
                            onClick={() => runBulletAction(ei, bi, "shorter")}
                            disabled={isLoading}
                            className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md border border-[#d8c8b8] text-[#a68a64] hover:text-[#7f5539] hover:border-[#7f5539] bg-white transition-all duration-150 disabled:opacity-40"
                          >
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M4 9h16M4 15h10" />
                            </svg>
                            Shorter
                          </button>
                          <button
                            onClick={() => runBulletAction(ei, bi, "rewrite")}
                            disabled={isLoading}
                            className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md border border-[#d8c8b8] text-[#a68a64] hover:text-[#656d4a] hover:border-[#656d4a] bg-white transition-all duration-150 disabled:opacity-40"
                          >
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 1 0 .49-3.1" />
                            </svg>
                            Rewrite
                          </button>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <input
                            type="text"
                            value={bulletInstructions[key] ?? ""}
                            onChange={(e) =>
                              setBulletInstructions((prev) => ({ ...prev, [key]: e.target.value }))
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && !isLoading && bulletInstructions[key]?.trim()) {
                                runBulletAction(ei, bi, "rewrite", bulletInstructions[key]);
                              }
                            }}
                            placeholder="Custom instruction… (optional)"
                            className="flex-1 text-xs px-3 py-1.5 rounded-md border border-[#e6d9ce] bg-[#faf7f4] text-[#414833] placeholder-[#c4ad98] focus:outline-none focus:border-[#a68a64] transition-colors"
                          />
                          <button
                            onClick={() => runBulletAction(ei, bi, "rewrite", bulletInstructions[key])}
                            disabled={isLoading || !bulletInstructions[key]?.trim()}
                            title="Rewrite with this instruction"
                            className="flex items-center px-2.5 py-1.5 rounded-md border border-[#d8c8b8] text-[#656d4a] hover:bg-[#656d4a] hover:text-white hover:border-[#656d4a] bg-white transition-all duration-150 disabled:opacity-30"
                          >
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                            </svg>
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
