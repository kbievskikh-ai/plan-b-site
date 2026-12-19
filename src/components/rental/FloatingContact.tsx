'use client';

import { useEffect, useRef, useState } from 'react';
import { TelegramIcon, WhatsAppIcon } from './ContactIcons';

// Плавающая кнопка связи витрины аренды (как на основном сайте): круглая, слегка «прыгает»,
// по нажатию раскрывается в WhatsApp и Telegram. Ссылки приходят готовыми (контакт + текст с кодом).
// Конверсии считает глобальный <ContactLinkTracker /> по ссылкам wa.me / t.me — onClick здесь не нужен.
export default function FloatingContact({ wa, tg, name }: { wa: string; tg: string; name: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const item = 'flex items-center gap-3 bg-white shadow-lg rounded-full pl-5 pr-2 py-2 hover:shadow-xl transition-shadow';
  return (
    <div ref={ref} className="fixed right-4 sm:right-6 z-50 transition-[bottom] duration-300" style={{ bottom: 'calc(max(1.25rem, env(safe-area-inset-bottom)) + var(--install-banner-h, 0px))' }}>
      {open && (
        <div className="mb-4 flex flex-col gap-3 items-end">
          <a href={tg} target="_blank" rel="noopener noreferrer" className={item}>
            <span className="text-sm font-semibold text-navy-900">Telegram · {name}</span>
            <span className="w-12 h-12 bg-[#229ED9] rounded-full flex items-center justify-center text-white"><TelegramIcon /></span>
          </a>
          <a href={wa} target="_blank" rel="noopener noreferrer" className={item}>
            <span className="text-sm font-semibold text-navy-900">WhatsApp · {name}</span>
            <span className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center text-white"><WhatsAppIcon /></span>
          </a>
        </div>
      )}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Закрыть варианты связи' : `Написать: ${name}`}
          aria-expanded={open}
          className={`w-16 h-16 rounded-full shadow-xl flex items-center justify-center transition-colors duration-300 ${open ? 'bg-navy-700' : 'bg-gold-500 hover:bg-gold-400 motion-safe:animate-bounce'}`}
          style={{ animationDuration: '2s' }}
        >
          {open ? (
            <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" /></svg>
          ) : (
            <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
          )}
        </button>
      </div>
    </div>
  );
}
