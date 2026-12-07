'use client';

import { useState } from 'react';

interface VideoWalkthroughEmbedProps {
  videoId?: string;
  title?: string;
  subtitle?: string;
}

export default function VideoWalkthroughEmbed({
  videoId = 'OcYC40S54Yw',
  title = 'Security Deposit Return Deadlines by State (2026 Walkthrough)',
  subtitle = 'Watch how to check your state return deadline, forwarding-address clock, and statutory penalty multiplier.',
}: VideoWalkthroughEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;

  return (
    <section
      aria-label="Video Walkthrough"
      className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
    >
      <div className="px-5 py-3.5 bg-[#0f2747] text-white flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#c8a24a]" />
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#c8a24a]">
            Video Walkthrough
          </span>
        </div>
        <span className="text-xs font-mono text-slate-300">Click to Load Player</span>
      </div>

      <div className="relative aspect-video w-full bg-slate-950">
        {loaded ? (
          <iframe
            className="w-full h-full border-0"
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            aria-label={`Play video: ${title}`}
            className="group relative block w-full h-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c8a24a]"
          >
            <img
              src={thumbnailUrl}
              alt={title}
              loading="lazy"
              decoding="async"
              width={480}
              height={360}
              className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent flex items-center justify-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#c8a24a] group-hover:bg-amber-300 group-hover:scale-105 transition flex items-center justify-center shadow-2xl">
                <svg className="w-8 h-8 text-[#0f2747] ml-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
            <div className="absolute bottom-3 left-4 right-4 text-white">
              <p className="text-sm font-bold drop-shadow line-clamp-1">{title}</p>
              <p className="text-xs text-slate-200 drop-shadow line-clamp-1">{subtitle}</p>
            </div>
          </button>
        )}
      </div>
    </section>
  );
}
