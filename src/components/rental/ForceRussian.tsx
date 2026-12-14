'use client';

import { useEffect } from 'react';
import { useLanguage } from '@/lib/i18n';

// Витрина аренды только на русском: шапка и футер переключаются на RU,
// при уходе со страницы возвращается прежний язык посетителя.
export default function ForceRussian() {
  const { language, setLanguage, ready } = useLanguage();
  useEffect(() => {
    if (!ready) return; // ждём, пока провайдер прочитает сохранённый язык посетителя
    const prev = language;
    if (prev !== 'ru') setLanguage('ru');
    return () => { if (prev !== 'ru') setLanguage(prev); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);
  return null;
}
