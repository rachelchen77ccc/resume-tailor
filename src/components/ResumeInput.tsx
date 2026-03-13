"use client";

import { useRef, useState } from "react";

interface Props {
  value: string;
  onChange: (text: string) => void;
  onFileUpload: (file: File) => void;
  onBlurExtract?: (text: string) => void;
}

export function ResumeInput({ value, onChange, onFileUpload, onBlurExtract }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    const ext = file.name.split(".").pop()?.toLowerCase();
    if (!["pdf", "docx", "doc", "txt"].includes(ext || "")) {
      alert("Please upload a PDF, DOCX, or TXT file.");
      return;
    }
    onFileUpload(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex items-start justify-between">
        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-[#7f5539]">
            Work Experience
          </label>
          <p className="text-xs text-[#a68a64] mt-1">Paste full resume — experience section auto-extracted</p>
        </div>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-1.5 text-xs text-[#7f5539] hover:text-[#414833] transition-colors duration-150 border border-[#d8c8b8] hover:border-[#a68a64] px-3 py-1.5 rounded-lg bg-[#ede0d4] shrink-0"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
          Upload file
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.doc,.txt"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
            e.target.value = "";
          }}
        />
      </div>

      <div
        className={`relative flex-1 rounded-xl border transition-colors duration-150 ${
          isDragging
            ? "border-[#656d4a] bg-[rgba(101,109,74,0.05)]"
            : "border-[#d8c8b8] focus-within:border-[#a68a64]"
        }`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={(e) => onBlurExtract?.(e.target.value)}
          placeholder={
            isDragging
              ? "Drop your resume here…"
              : "Paste full resume here — the work experience section will be auto-extracted.\n\nOr drag & drop a PDF / DOCX / TXT file."
          }
          className="w-full h-full min-h-[300px] resize-none bg-[#faf7f4] text-[#414833] text-sm leading-relaxed p-5 rounded-xl"
        />
        {isDragging && (
          <div className="absolute inset-0 flex items-center justify-center rounded-xl pointer-events-none">
            <div className="flex items-center gap-2 text-[#656d4a] text-sm font-semibold">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              Drop file
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-[#a68a64]">
        <span>PDF · DOCX · TXT</span>
        {value && <span>{value.split(/\s+/).filter(Boolean).length.toLocaleString()} words</span>}
      </div>
    </div>
  );
}
