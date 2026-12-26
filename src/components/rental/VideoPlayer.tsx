'use client';

import { useState } from 'react';
import { parseYouTube } from '@/lib/video';

// Видео YouTube на странице объекта: сначала только обложка с кнопкой ▶, сам плеер грузится по нажатию (страница не тормозит).
// youtube-nocookie.com, rel=0 (без чужих «похожих» роликов в конце). Shorts — вертикально, на телефоне во всю ширину.
export default function VideoPlayer({ url }: { url?: string | null }) {
  const v = parseYouTube(url);
  const [on, setOn] = useState(false);
  const [thumbIdx, setThumbIdx] = useState(0);
  if (!v) return null;
  const embed = `https://www.youtube-nocookie.com/embed/${v.id}?rel=0&autoplay=1&playsinline=1&modestbranding=1`;
  // Обложка: лучшая из доступных. ytimg на отсутствующий размер отдаёт 404 с серой заглушкой 120x90 (onError не срабатывает),
  // поэтому проверяем реальный размер после загрузки и переходим к следующему варианту.
  const sizes = v.short ? ['oardefault', 'hqdefault'] : ['maxresdefault', 'sddefault', 'hqdefault'];
  const thumb = `https://i.ytimg.com/vi/${v.id}/${sizes[Math.min(thumbIdx, sizes.length - 1)]}.jpg`;
  const nextThumb = () => setThumbIdx((i) => Math.min(i + 1, sizes.length - 1));
  return (
    <div className="mt-4">
      <div className="mb-2 font-heading text-xl font-bold text-navy-900">Видео</div>
      <div className={`relative mx-auto w-full overflow-hidden rounded-2xl bg-black ${v.short ? 'aspect-[9/16] sm:max-w-[360px]' : 'aspect-video'}`}>
        {on ? (
          <iframe
            src={embed}
            title="Видео объекта"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button type="button" onClick={() => setOn(true)} aria-label="Смотреть видео" className="group absolute inset-0 h-full w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumb} alt="" loading="lazy" decoding="async" onError={nextThumb} onLoad={(e) => { if (e.currentTarget.naturalWidth <= 120) nextThumb(); }} className="absolute inset-0 h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold-400 text-navy-900 shadow-xl ring-4 ring-white/70 transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
              <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8 sm:h-10 sm:w-10" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
