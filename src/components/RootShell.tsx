import { Inter, Playfair_Display } from "next/font/google";
import "@/app/globals.css";
import Providers from "@/components/Providers";
import GTMScript from "@/components/GTMScript";
import MetaPixel from "@/components/MetaPixel";
import ContactLinkTracker from "@/components/ContactLinkTracker";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

type Lang = "en" | "ru" | "pt";

// Общая оболочка <html>: каждая группа маршрутов ((main) en, (arenda) ru, (ru), (pt)) подключает её со своим lang.
// Язык задаётся маршрутом, поэтому <html lang> и весь текст приходят в исходном HTML без JS.
export default function RootShell({ lang, persist, children }: { lang: Lang; persist?: boolean; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="preconnect" href="https://plan-b-admin-api-production.up.railway.app" />
        <link rel="dns-prefetch" href="https://plan-b-admin-api-production.up.railway.app" />
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body className={inter.className}>
        <GTMScript />
        <MetaPixel />
        <ContactLinkTracker />
        <Providers lang={lang === "en" ? undefined : lang} persist={persist}>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
