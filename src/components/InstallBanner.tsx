'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage, Language } from '@/lib/i18n';

// Плашка «Установите приложение» для двух независимых PWA:
//  • «Plan B Аренда»      — страницы /arenda/* (всегда по-русски)
//  • «Plan B Инвестиции»  — все публичные страницы основного сайта (RU / EN / PT по языку страницы)
// Только мобильные. Не показываем, если приложение уже установлено (standalone).
// «Закрыть» — молчим 30 дней. Появляется через 6 секунд или после прокрутки на 30%.
// Пока плашка видна, плавающие кнопки связи поднимаются над ней (CSS-переменная --install-banner-h).

type App = 'rental' | 'invest';
type Mode = 'android' | 'ios' | 'inapp';
type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

const DAY = 24 * 60 * 60 * 1000;
const SNOOZE = 30 * DAY;
const INSTALLED_SNOOZE = 365 * DAY;
const SKIP_PREFIXES = ['/admin', '/api'];
const key = (app: App) => `planb_install_until_${app}`;

function snoozed(app: App) {
  try { return Number(localStorage.getItem(key(app)) || 0) > Date.now(); } catch { return false; }
}
function snooze(app: App, ms = SNOOZE) {
  try { localStorage.setItem(key(app), String(Date.now() + ms)); } catch { /* private mode */ }
}

const TEXT: Record<Language, { title: Record<App, string>; ios: string; inapp: string; install: string; close: string; aria: string }> = {
  ru: {
    title: { rental: 'Установите приложение Plan B Аренда', invest: 'Установите приложение Plan B Инвестиции' },
    ios: 'Нажмите «Поделиться» → «На экран „Домой“»',
    inapp: 'Откройте в браузере, чтобы установить приложение',
    install: 'Установить', close: 'Закрыть', aria: 'Установка приложения',
  },
  en: {
    title: { rental: 'Install the Plan B Rental app', invest: 'Install the Plan B Invest app' },
    ios: 'Tap “Share” → “Add to Home Screen”',
    inapp: 'Open in your browser to install the app',
    install: 'Install', close: 'Close', aria: 'Install the app',
  },
  pt: {
    title: { rental: 'Instale o app Plan B Aluguel', invest: 'Instale o app Plan B Investimentos' },
    ios: 'Toque em “Compartilhar” → “Adicionar à Tela de Início”',
    inapp: 'Abra no navegador para instalar o app',
    install: 'Instalar', close: 'Fechar', aria: 'Instalar o app',
  },
};

// Встроенные браузеры (Telegram, Instagram, WhatsApp, Facebook и т.п.) установку не поддерживают
function isInApp(ua: string) {
  if (/FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Telegram|Line\/|MicroMessenger|TikTok|Snapchat|Twitter|LinkedInApp/i.test(ua)) return true;
  const ios = /iPhone|iPod|iPad/.test(ua);
  if (ios && !/Safari\//.test(ua)) return true; // iOS WebView: нет токена Safari
  if (/Android/.test(ua) && /; wv\)/.test(ua)) return true; // Android WebView
  return false;
}

function ShareIcon() {
  return (
    <svg className="inline-block w-4 h-4 -mt-0.5 mx-0.5 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 16V4M8 8l4-4 4 4" /><path d="M6 12H5a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7a1 1 0 0 0-1-1h-1" />
    </svg>
  );
}

export default function InstallBanner() {
  const path = usePathname() || '/';
  const { language } = useLanguage();
  const app: App = path === '/arenda' || path.startsWith('/arenda/') ? 'rental' : 'invest';
  const skip = SKIP_PREFIXES.some((p) => path === p || path.startsWith(p + '/'));
  const lang: Language = app === 'rental' ? 'ru' : language;
  const tx = TEXT[lang] || TEXT.en;

  const [mode, setMode] = useState<Mode | null>(null);
  const [evt, setEvt] = useState<BIPEvent | null>(null);
  const [ready, setReady] = useState(false); // прошло 6 секунд или прокрутили 30%
  const [env, setEnv] = useState<'android' | 'ios' | 'inapp' | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  // 1) среда: мобильный? уже установлено? отложено?
  useEffect(() => {
    setMode(null); setEvt(null); setReady(false); setEnv(null);
    if (skip || snoozed(app)) return;
    const standalone = window.matchMedia('(display-mode: standalone)').matches
      || window.matchMedia('(display-mode: minimal-ui)').matches
      || (navigator as unknown as { standalone?: boolean }).standalone === true;
    if (standalone) return;
    const ua = navigator.userAgent;
    const ios = /iPhone|iPod/.test(ua) || (/iPad/.test(ua) && 'ontouchend' in document);
    const android = /Android/i.test(ua);
    if (!ios && !android) return; // десктоп — не показываем
    setEnv(isInApp(ua) ? 'inapp' : ios ? 'ios' : 'android');
  }, [path, app, skip]);

  // 2) триггер: 6 секунд или прокрутка на 30%
  useEffect(() => {
    if (!env) return;
    const t = setTimeout(() => setReady(true), 6000);
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.3) setReady(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); };
  }, [env, path]);

  // 3) Android: ждём beforeinstallprompt (Chrome сам решает, что приложение устанавливаемо)
  useEffect(() => {
    if (env !== 'android') return;
    const onBip = (e: Event) => { e.preventDefault(); setEvt(e as BIPEvent); };
    const onInstalled = () => { snooze(app, INSTALLED_SNOOZE); setMode(null); };
    window.addEventListener('beforeinstallprompt', onBip);
    window.addEventListener('appinstalled', onInstalled);
    return () => { window.removeEventListener('beforeinstallprompt', onBip); window.removeEventListener('appinstalled', onInstalled); };
  }, [env, app]);

  // 4) итоговый режим показа
  useEffect(() => {
    if (!env || !ready) return;
    if (env === 'android') setMode(evt ? 'android' : null);
    else setMode(env);
  }, [env, ready, evt]);

  // 5) освободить место для плавающей кнопки связи
  useEffect(() => {
    const root = document.documentElement;
    if (!mode || !boxRef.current) { root.style.removeProperty('--install-banner-h'); return; }
    const h = boxRef.current.offsetHeight + 12;
    root.style.setProperty('--install-banner-h', `${h}px`);
    return () => { root.style.removeProperty('--install-banner-h'); };
  }, [mode, lang]);

  if (!mode) return null;

  const close = () => { snooze(app); setMode(null); };
  const install = async () => {
    if (!evt) return;
    await evt.prompt();
    await evt.userChoice.catch(() => null);
    snooze(app, INSTALLED_SNOOZE); setMode(null);
  };

  return (
    <div
      ref={boxRef}
      role="dialog"
      aria-label={tx.aria}
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-md rounded-2xl border border-gold-500/50 bg-cream-50 text-navy-900 shadow-xl px-4 py-3 flex items-center gap-3"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))', colorScheme: 'light' }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={app === 'rental' ? '/pwa/rental-icon-192.png?v=2' : '/pwa/invest-icon-192.png'} alt="" width={44} height={44} className="rounded-xl shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="font-semibold leading-tight">{tx.title[app]}</div>
        {mode === 'ios' && <div className="text-sm text-gray-700 leading-snug mt-0.5">{renderIosHint(tx.ios)}</div>}
        {mode === 'inapp' && <div className="text-sm text-gray-700 leading-snug mt-0.5">{tx.inapp}</div>}
      </div>
      {mode === 'android' && (
        <button onClick={install} className="shrink-0 rounded-lg bg-gold-400 text-navy-900 font-semibold px-4 py-2 border border-gold-500">{tx.install}</button>
      )}
      <button onClick={close} aria-label={tx.close} className="shrink-0 -mr-1 w-8 h-8 rounded-full text-gray-600 text-xl leading-none">×</button>
    </div>
  );
}

// Подсказка iOS: иконка «Поделиться» вставляется после первого слова-кнопки (Нажмите / Tap / Toque em)
function renderIosHint(text: string) {
  const m = text.match(/^(\S+(?:\s+em)?)\s(.*)$/);
  if (!m) return text;
  return (<>{m[1]} <ShareIcon /> {m[2]}</>);
}
