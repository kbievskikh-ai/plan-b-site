import type { Metadata } from "next";
import { metadata as root } from "@/app/_shared/root-metadata";

export type HomeLang = "en" | "ru" | "pt";
export const SITE = "https://planbbrazil.com";
export const HOME_PATH: Record<HomeLang, string> = { en: "/", ru: "/ru", pt: "/pt" };
const LOCALE: Record<HomeLang, string> = { en: "en_US", ru: "ru_RU", pt: "pt_BR" };

const T: Record<HomeLang, { title: string; description: string; og: string }> = {
  en: {
    title: "Plan B — Real Estate Investment in Brazil",
    description: "Independent real estate investment advisor in Santa Catarina, Brazil. Honest yield and risk analysis for foreign investors in Florianópolis, Balneário Camboriú, and coastal Santa Catarina.",
    og: "Independent real estate investment advisor in Santa Catarina, Brazil. Honest yield and risk analysis for foreign investors.",
  },
  ru: {
    title: "Plan B — инвестиции в недвижимость Бразилии",
    description: "Независимый консультант по инвестициям в недвижимость в Санта-Катарине, Бразилия. Честный анализ доходности и рисков для иностранных инвесторов во Флорианополисе, Балнеариу-Камбориу и на побережье Санта-Катарины.",
    og: "Независимый консультант по инвестициям в недвижимость в Санта-Катарине, Бразилия. Честный анализ доходности и рисков для иностранных инвесторов.",
  },
  pt: {
    title: "Plan B — Investimento imobiliário no Brasil",
    description: "Consultor independente de investimento imobiliário em Santa Catarina, Brasil. Análise honesta de rentabilidade e riscos para investidores estrangeiros em Florianópolis, Balneário Camboriú e no litoral catarinense.",
    og: "Consultor independente de investimento imobiliário em Santa Catarina, Brasil. Análise honesta de rentabilidade e riscos para investidores estrangeiros.",
  },
};

export function homeMetadata(lang: HomeLang): Metadata {
  const t = T[lang];
  const url = SITE + HOME_PATH[lang];
  return {
    ...root,
    title: t.title,
    description: t.description,
    alternates: {
      canonical: url,
      languages: { en: SITE + "/", ru: SITE + "/ru", pt: SITE + "/pt", "x-default": SITE + "/" },
    },
    openGraph: {
      ...(root.openGraph as object),
      title: t.title,
      description: t.og,
      url,
      locale: LOCALE[lang],
      alternateLocale: (Object.keys(LOCALE) as HomeLang[]).filter((l) => l !== lang).map((l) => LOCALE[l]),
      images: [{ url: SITE + "/opengraph-image.png", width: 1200, height: 630, alt: t.title }],
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.og, images: [SITE + "/opengraph-image.png"] },
  };
}
export const homeDescription = (lang: HomeLang) => T[lang].description;
export const homeTitle = (lang: HomeLang) => T[lang].title;
