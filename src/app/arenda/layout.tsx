import type { Metadata, Viewport } from "next";
import { PWA_SPLASH } from "@/lib/pwa-splash";
import ArendaHeader from "@/components/rental/ArendaHeader";
import ArendaFooter from "@/components/rental/ArendaFooter";
import InvestBanner from "@/components/rental/InvestBanner";

// Витрина только в светлой теме: color-scheme фиксируем, чтобы телефон не перекрашивал в тёмную
export const viewport: Viewport = { colorScheme: "light", themeColor: "#14213D" };

// Отдельная установка витрины аренды: своя иконка и манифест, открывает сразу /arenda
export const metadata: Metadata = {
  manifest: "/pwa/rental.webmanifest",
  icons: {
    icon: [{ url: "/pwa/rental-favicon-32.png?v=2", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/pwa/rental-apple-touch-icon-180.png?v=2", sizes: "180x180" }],
  },
  appleWebApp: { capable: true, title: "Аренда", statusBarStyle: "default", startupImage: PWA_SPLASH },
};

export default function ArendaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="arenda-light" style={{ colorScheme: "light" }}>
      <ArendaHeader />
      {children}
      <InvestBanner />
      <ArendaFooter />
    </div>
  );
}
