'use client';

import dynamic from 'next/dynamic';
import Hero from '@/components/Hero';
import FloatingChat from '@/components/FloatingChat';
import { useSettings } from '@/lib/settings';
import type { Property } from '@/data/properties';

// Below-the-fold sections: code-split so their JS (incl. framer-motion usage)
// isn't parsed/executed as part of the initial page load. ssr:true keeps the
// HTML/SEO content server-rendered — only the client bundle is split.
// Hero is h-screen (full viewport height), so everything below it — including
// AboutKonstantin/BricsAwardSection — is below-the-fold and safe to defer.
const AboutKonstantin = dynamic(() => import('@/components/AboutKonstantin'), { ssr: true });
const BricsAwardSection = dynamic(() => import('@/components/BricsAwardSection'), { ssr: true });
const TrustNetwork = dynamic(() => import('@/components/TrustNetwork'), { ssr: true });
const Partners = dynamic(() => import('@/components/Partners'), { ssr: true });
const FeaturedProperties = dynamic(() => import('@/components/FeaturedProperties'), { ssr: true });
const WhyBrazil = dynamic(() => import('@/components/WhyBrazil'), { ssr: true });
const RealParquePromo = dynamic(() => import('@/components/RealParquePromo'), { ssr: true });
const PlanBTools = dynamic(() => import('@/components/PlanBTools'), { ssr: true });
const ResearchInsights = dynamic(() => import('@/components/ResearchInsights'), { ssr: true });
const FAQ = dynamic(() => import('@/components/FAQ'), { ssr: true });
const AdditionalFreeTools = dynamic(() => import('@/components/AdditionalFreeTools'), { ssr: true });
const ConsultationCTA = dynamic(() => import('@/components/ConsultationCTA'), { ssr: true });

export default function SectionManager({ initialProperties }: { initialProperties?: Property[] }) {
  const { settings, show, loaded } = useSettings();

  if (!loaded) {
    return (
      <>
        <FloatingChat />
        <Hero />
        <AboutKonstantin />
        <BricsAwardSection />
        <TrustNetwork />
        <Partners />
        <PlanBTools />
        <RealParquePromo />
        <FeaturedProperties initialProperties={initialProperties} />
        <WhyBrazil />
        <ResearchInsights />
        <FAQ />
        <AdditionalFreeTools />
        <ConsultationCTA />
      </>
    );
  }

  return (
    <>
      <FloatingChat />
      {show('section_hero') && <Hero mediaUrl={settings.hero_media_url || undefined} mediaType={settings.hero_media_type || undefined} />}
      {show('section_about') && <AboutKonstantin />}
      {show('section_about') && <BricsAwardSection />}
      {show('section_about') && <TrustNetwork />}
      {show('section_about') && <Partners />}
      <PlanBTools />
      <RealParquePromo />
      {show('section_featured_properties') && <FeaturedProperties initialProperties={initialProperties} />}
      {show('section_why_brazil') && <WhyBrazil />}
      <ResearchInsights />
      {show('section_faq') && <FAQ />}
      <AdditionalFreeTools />
      <ConsultationCTA />
    </>
  );
}
