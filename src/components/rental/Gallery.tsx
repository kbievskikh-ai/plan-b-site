'use client';

import { useRef, useState } from 'react';

export default function Gallery({ photos, video, alt, ratio = 4 / 3 }: { photos: string[]; video?: string | null; alt: string; ratio?: number }) {
  const frame = { aspectRatio: String(Math.min(4 / 3, Math.max(3 / 4, ratio))) };
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const slides = photos.length + (video ? 1 : 0);
  const go = (n: number) => {
    const el = ref.current; if (!el) return;
    const k = Math.max(0, Math.min(slides - 1, n));
    el.scrollTo({ left: k * el.clientWidth, behavior: 'smooth' });
  };
  return (
    <div className="relative">
      <div ref={ref} onScroll={(e) => { const el = e.currentTarget; setI(Math.round(el.scrollLeft / el.clientWidth)); }}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none rounded-lg bg-cream-200" style={{ scrollbarWidth: 'none' }}>
        {photos.map((u, k) => (
          <div key={u} style={frame} className="snap-center shrink-0 w-full max-h-[78vh] flex items-center justify-center bg-cream-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={u} alt={`${alt}, фото ${k + 1}`} loading={k === 0 ? 'eager' : 'lazy'} decoding="async" className="max-w-full max-h-full object-contain" />
          </div>
        ))}
        {video && (
          <div style={frame} className="snap-center shrink-0 w-full max-h-[78vh] bg-black">
            <video src={video} controls playsInline preload="none" className="w-full h-full object-contain" />
          </div>
        )}
      </div>
      {slides > 1 && (
        <>
          <button onClick={() => go(i - 1)} aria-label="Назад" className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-cream-50/95 text-navy-900 border border-gold-500/40 items-center justify-center">‹</button>
          <button onClick={() => go(i + 1)} aria-label="Вперёд" className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-cream-50/95 text-navy-900 border border-gold-500/40 items-center justify-center">›</button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-cream-50/90 text-navy-900 border border-gold-500/40 text-xs px-3 py-1 rounded-full">{i + 1} / {slides}</div>
        </>
      )}
    </div>
  );
}
