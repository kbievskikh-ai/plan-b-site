'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

// Мягкая плашка «Установите приложение Plan B»: только мобильные, только на / и /arenda,
// только если PWA ещё не установлено. Закрыл — больше не показываем (localStorage).
const KEY = 'planb_install_dismissed';
const PAGES = ['/', '/arenda'];

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

function dismissed() { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } }
function remember() { try { localStorage.setItem(KEY, '1'); } catch { /* private mode */ } }

export default function InstallBanner() {
  const path = usePathname();
  const [mode, setMode] = useState<'android' | 'ios' | null>(null);
  const [evt, setEvt] = useState<BIPEvent | null>(null);

  useEffect(() => {
    if (!PAGES.includes(path || '')) { setMode(null); return; }
    if (dismissed()) return;
    const standalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone === true;
    if (standalone) return;
    const ua = navigator.userAgent;
    const ios = /iPhone|iPod/.test(ua) || (/iPad/.test(ua) && 'ontouchend' in document);
    const android = /Android/i.test(ua);
    if (!ios && !android) return; // десктоп — не показываем

    let timer: ReturnType<typeof setTimeout> | undefined;
    if (ios) {
      timer = setTimeout(() => setMode('ios'), 2500);
    }
    const onBip = (e: Event) => {
      e.preventDefault();
      setEvt(e as BIPEvent);
      timer = setTimeout(() => setMode('android'), 2500);
    };
    const onInstalled = () => { remember(); setMode(null); };
    window.addEventListener('beforeinstallprompt', onBip);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('beforeinstallprompt', onBip);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, [path]);

  if (!mode) return null;

  const close = () => { remember(); setMode(null); };
  const install = async () => {
    if (!evt) return;
    await evt.prompt();
    await evt.userChoice.catch(() => null);
    remember(); setMode(null);
  };

  return (
    <div role="dialog" aria-label="Установка приложения"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-md rounded-2xl border border-gold-500/50 bg-cream-50 text-navy-900 shadow-xl px-4 py-3 flex items-center gap-3"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))', colorScheme: 'light' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={path === '/arenda' ? '/pwa/rental-icon-192.png' : '/pwa/invest-icon-192.png'} alt="" width={44} height={44} className="rounded-xl shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="font-semibold leading-tight">Установите приложение Plan B</div>
        {mode === 'ios' && (
          <div className="text-sm text-gray-700 leading-snug mt-0.5">Нажмите «Поделиться» → «На экран „Домой“»</div>
        )}
      </div>
      {mode === 'android' && (
        <button onClick={install} className="shrink-0 rounded-lg bg-gold-400 text-navy-900 font-semibold px-4 py-2 border border-gold-500">Установить</button>
      )}
      <button onClick={close} aria-label="Закрыть" className="shrink-0 -mr-1 w-8 h-8 rounded-full text-gray-600 text-xl leading-none">×</button>
    </div>
  );
}
