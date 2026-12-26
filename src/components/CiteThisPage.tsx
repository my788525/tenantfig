'use client';

import { useState } from 'react';

export interface CitationSource {
  label: string;
  url: string;
}

interface CiteThisPageProps {
  siteName: string;
  pageTitle: string;
  canonicalUrl: string;
  updatedDate: string;
  yearLabel?: string;
  sources: CitationSource[];
}

export function CiteThisPage({
  siteName,
  pageTitle,
  canonicalUrl,
  updatedDate,
  yearLabel = '2026–2027',
  sources,
}: CiteThisPageProps) {
  const [copied, setCopied] = useState(false);
  const citationText = `${siteName}. "${pageTitle} (${yearLabel})." Updated ${updatedDate}. ${canonicalUrl}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(citationText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = citationText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      aria-label="Primary sources and citation"
      className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 space-y-5 text-sm text-slate-700"
    >
      {sources.length > 0 && (
        <div className="space-y-2.5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-900">
            Primary Sources
          </h2>
          <ul className="space-y-1.5 list-disc pl-5 text-sm text-slate-700">
            {sources.map((src) => (
              <li key={src.url}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 hover:underline"
                >
                  {src.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="pt-4 border-t border-slate-200 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-900">
            How to Cite This Page
          </h2>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {copied ? 'Copied' : 'Copy Citation'}
          </button>
        </div>
        <p className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-xs leading-relaxed text-slate-800 break-words">
          {citationText}
        </p>
      </div>
    </section>
  );
}
