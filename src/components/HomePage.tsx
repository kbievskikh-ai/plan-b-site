import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionManager from "@/components/SectionManager";
import { getAllProperties } from "@/lib/properties-server";
import { HOME_PATH, homeDescription, homeTitle, type HomeLang } from "@/lib/home-seo";

const SITE = "https://planbbrazil.com";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE}/#organization`,
  name: "Plan B Brazil",
  alternateName: "Konstantin Bievskikh — Plan B Brazil",
  description:
    "Independent real estate investment advisor in Santa Catarina, Brazil, works with foreign investors, provides honest yield and risk analysis for every property.",
  url: SITE,
  availableLanguage: ["en", "ru", "pt"],
  image: `${SITE}/opengraph-image.png`,
  telephone: "+5548988117424",
  email: "kbievskikh@planbbrazil.com",
  identifier: "CRECI-SC 59616-F",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Florianópolis",
    addressRegion: "SC",
    addressCountry: "BR",
  },
  areaServed: {
    "@type": "State",
    name: "Santa Catarina",
  },
  founder: {
    "@type": "Person",
    name: "Konstantin Bievskikh",
    jobTitle: "Independent Real Estate Investment Advisor",
    identifier: "CRECI-SC 59616-F",
  },
  sameAs: [
    "https://www.instagram.com/kbievskikh/",
    "https://www.linkedin.com/in/konstantin-bievskikh-05b61731b",
    "https://t.me/+_rolsmvxwIs0ODMy",
  ],
};

// lang: язык версии страницы (/, /ru, /pt). Текст секций берётся из словаря по языку провайдера, заданному в layout группы,
// поэтому русский/португальский текст сразу приходит в исходном HTML.
export default async function HomePage({ lang = "en" }: { lang?: HomeLang }) {
  const properties = await getAllProperties();
  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE}${HOME_PATH[lang]}#webpage`,
    url: `${SITE}${HOME_PATH[lang]}`,
    name: homeTitle(lang),
    description: homeDescription(lang),
    inLanguage: lang,
    isPartOf: { "@id": `${SITE}/#organization` },
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />
      <Header />
      <SectionManager initialProperties={properties} />
      <Footer />
    </main>
  );
}
