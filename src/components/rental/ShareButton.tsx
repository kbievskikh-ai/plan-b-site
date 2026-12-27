'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

type Props = {
  text: string;                      // текст сообщения (без ссылки)
  url: string;                       // ссылка (уже с ?utm_source=share)
  code?: string;                     // код объекта для аналитики
  kind: 'rental' | 'sale' | 'selection';
  variant: 'icon' | 'full';          // icon — маленькая иконка на карточке; full — заметная кнопка с подписью
  label?: string;
  className?: string;
};

type W = Window & { dataLayer?: unknown[] };

function track(method: string, kind: string, code?: string) {
  const w = window as W;
  (w.dataLayer = w.dataLayer || []).push({ event: 'share', method, content_type: kind, item_id: code || 'selection' });
}

/** Системное меню — только на телефоне/планшете; на компьютере своё меню из трёх пунктов. */
function canNativeShare() {
  if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') return false;
  const coarse = window.matchMedia?.('(pointer: coarse)').matches;
  return !!coarse || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

async function copy(textToCopy: string) {
  try { await navigator.clipboard.writeText(textToCopy); return true; } catch { /* fallback ниже */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = textToCopy; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy'); document.body.removeChild(ta); return ok;
  } catch { return false; }
}

export default function ShareButton({ text, url, code, kind, variant, label = 'Поделиться', className = '' }: Props) {
  const btn = useRef<HTMLButtonElement>(null);
  const [menu, setMenu] = useState<{ top: number; left: number } | null>(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!menu) return;
    const close = () => setMenu(null);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', close, { passive: true });
    window.addEventListener('resize', close);
    return () => { document.removeEventListener('keydown', onKey); window.removeEventListener('scroll', close); window.removeEventListener('resize', close); };
  }, [menu]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const onClick = async (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();     // клик по иконке на карточке не открывает карточку
    if (canNativeShare()) {
      try { await navigator.share({ text, url }); track('native', kind, code); } catch { /* человек закрыл меню */ }
      return;
    }
    const r = btn.current?.getBoundingClientRect();
    if (!r) return;
    const w = 220;
    setMenu({ top: Math.min(r.bottom + 6, window.innerHeight - 170), left: Math.max(8, Math.min(r.right - w, window.innerWidth - w - 8)) });
  };

  const pick = (method: 'telegram' | 'whatsapp') => (e: React.MouseEvent) => {
    e.stopPropagation(); track(method, kind, code); setMenu(null);
  };
  const tgHref = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
  const waHref = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;

  const onCopy = async (e: React.MouseEvent) => {
    e.stopPropagation(); setMenu(null);
    if (await copy(url)) { track('copy', kind, code); setToast('Ссылка скопирована'); } else setToast('Не удалось скопировать');
  };

  const icon = (
    <svg className={variant === 'icon' ? 'w-[18px] h-[18px]' : 'w-5 h-5'} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
      <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
    </svg>
  );

  const item = 'flex w-full items-center gap-3 px-4 py-3 text-left text-base font-medium text-navy-900 hover:bg-cream-100';

  return (
    <>
      {variant === 'icon' ? (
        <button ref={btn} type="button" onClick={onClick} aria-label={label} title={label}
          className={`flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/50 bg-cream-50 text-navy-900 shadow-sm hover:bg-gold-400/30 ${className}`}>
          {icon}
        </button>
      ) : (
        <button ref={btn} type="button" onClick={onClick}
          className={`inline-flex items-center gap-2 rounded-xl border-2 border-gold-500 bg-cream-50 px-4 py-2.5 text-base font-semibold text-navy-900 hover:bg-gold-400/30 ${className}`}>
          {icon}<span>{label}</span>
        </button>
      )}

      {menu && typeof document !== 'undefined' && createPortal(
        <>
          <div className="fixed inset-0 z-[90]" onClick={() => setMenu(null)} />
          <div role="menu" style={{ top: menu.top, left: menu.left, width: 220 }}
            className="fixed z-[91] overflow-hidden rounded-xl border border-gold-500/40 bg-cream-50 shadow-xl">
            <a role="menuitem" className={item} href={tgHref} target="_blank" rel="noopener noreferrer" onClick={pick('telegram')}>Telegram</a>
            <a role="menuitem" className={`${item} border-t border-gold-500/20`} href={waHref} target="_blank" rel="noopener noreferrer" onClick={pick('whatsapp')}>WhatsApp</a>
            <button role="menuitem" type="button" className={`${item} border-t border-gold-500/20`} onClick={onCopy}>Скопировать ссылку</button>
          </div>
        </>, document.body)}

      {toast && typeof document !== 'undefined' && createPortal(
        <div role="status" className="fixed bottom-24 left-1/2 z-[95] -translate-x-1/2 rounded-full bg-navy-900 px-5 py-3 text-base font-semibold text-cream-50 shadow-xl">{toast}</div>,
        document.body)}
    </>
  );
}
