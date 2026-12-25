"use client";

import React, { useState } from "react";

interface CopyTextButtonProps {
  text: string;
  label?: string;
}

export default function CopyTextButton({
  text,
  label = "Copy Letter / Summary",
}: CopyTextButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`no-print inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
        copied
          ? "bg-emerald-600 text-white"
          : "bg-[#0f2747] hover:bg-[#1a3b68] text-white"
      }`}
    >
      <span aria-hidden="true">{copied ? "✓" : "📋"}</span>
      <span>{copied ? "Copied to Clipboard" : label}</span>
    </button>
  );
}
