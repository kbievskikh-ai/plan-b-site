import type { Metadata, Viewport } from "next";
import { PWA_SPLASH } from "@/lib/pwa-splash";

export const viewport: Viewport = { themeColor: "#14213D" };

export const metadata: Metadata = {
  metadataBase: new URL("https://planbbrazil.com"),
  manifest: "/pwa/invest.webmanifest",
  icons: { apple: [{ url: "/pwa/invest-apple-touch-icon-180.png", sizes: "180x180" }] },
  appleWebApp: { capable: true, title: "Инвестиции", statusBarStyle: "default", startupImage: PWA_SPLASH },
  title: "Plan B — Real Estate Investment in Brazil",
  description:
    "Independent real estate investment advisor in Santa Catarina, Brazil. Honest yield and risk analysis for foreign investors in Florianópolis, Balneário Camboriú, and coastal Santa Catarina.",
  openGraph: {
    title: "Plan B — Real Estate Investment in Brazil",
    description: "Independent real estate investment advisor in Santa Catarina, Brazil. Honest yield and risk analysis for foreign investors.",
    url: "https://planbbrazil.com",
    siteName: "Plan B Brazil",
    images: [
      {
        url: "https://planbbrazil.com/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Plan B — Real Estate Investment in Brazil",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Plan B — Real Estate Investment in Brazil",
    description: "Independent real estate investment advisor in Santa Catarina, Brazil. Honest yield and risk analysis for foreign investors.",
    images: ["https://planbbrazil.com/opengraph-image.png"],
  },
};

