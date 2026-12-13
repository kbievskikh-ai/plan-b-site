'use client';

import { useRef, useState } from 'react';

export default function Gallery({ photos, video, alt }: { photos: string[]; video?: string | null; alt: string }) {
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
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none rounded-2xl bg-gray-200" style={{ scrollbarWidth: 'none' }}>
        {photos.map((u, k) => (
          <div key={u} className="snap-center shrink-0 w-full aspect-[4/3]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={u} alt={`${alt}, фото ${k + 1}`} loading={k === 0 ? 'eager' : 'lazy'} className="w-full h-full object-cover" />
          </div>
        ))}
        {video && (
          <div className="snap-center shrink-0 w-full aspect-[4/3] bg-black">
            <video src={video} controls playsInline preload="none" className="w-full h-full object-contain" />
          </div>
        )}
      </div>
      {slides > 1 && (
        <>
          <button onClick={() => go(i - 1)} aria-label="Назад" className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 items-center justify-center">‹</button>
          <button onClick={() => go(i + 1)} aria-label="Вперёд" className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 items-center justify-center">›</button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/55 text-white text-xs px-3 py-1 rounded-full">{i + 1} / {slides}</div>
        </>
      )}
    </div>
  );
}
