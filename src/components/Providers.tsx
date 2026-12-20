'use client';

import { ReactNode } from 'react';
import { LanguageProvider } from '@/lib/i18n';
import { SettingsProvider } from '@/lib/settings';
import InstallBanner from '@/components/InstallBanner';

export default function Providers({ children, lang, persist }: { children: ReactNode; lang?: 'en' | 'ru' | 'pt'; persist?: boolean }) {
  return (
    <LanguageProvider initialLanguage={lang} persist={persist}>
      <SettingsProvider>
        {children}
        <InstallBanner />
      </SettingsProvider>
    </LanguageProvider>
  );
}
