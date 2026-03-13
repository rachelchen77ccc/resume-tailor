"use client";

interface Props {
  value: string;
  onChange: (text: string) => void;
}

export function JdInput({ value, onChange }: Props) {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex items-start justify-between">
        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-[#7f5539]">
            Job Description
          </label>
          <p className="text-xs text-[#a68a64] mt-1">Paste the full JD for best results</p>
        </div>
        {value && (
          <button
            onClick={() => onChange("")}
            className="text-xs text-[#a68a64] hover:text-[#7f5539] transition-colors duration-150 border border-[#d8c8b8] hover:border-[#a68a64] px-3 py-1.5 rounded-lg bg-[#ede0d4] shrink-0"
          >
            Clear
          </button>
        )}
      </div>

      <div className="relative flex-1 rounded-xl border border-[#d8c8b8] focus-within:border-[#a68a64] transition-colors duration-150">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={"Paste the full job description here.\n\nInclude responsibilities, requirements, and any keywords you want to match."}
          className="w-full h-full min-h-[300px] resize-none bg-[#faf7f4] text-[#414833] text-sm leading-relaxed p-5 rounded-xl"
        />
      </div>

      <div className="flex items-center justify-between text-xs text-[#a68a64]">
        <span>Responsibilities · Requirements · Keywords</span>
        {value && <span>{value.split(/\s+/).filter(Boolean).length.toLocaleString()} words</span>}
      </div>
    </div>
  );
}
