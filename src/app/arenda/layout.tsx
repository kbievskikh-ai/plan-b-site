import type { Metadata } from "next";
import { PWA_SPLASH } from "@/lib/pwa-splash";

// Отдельная установка витрины аренды: своя иконка и манифест, открывает сразу /arenda
export const metadata: Metadata = {
  manifest: "/pwa/rental.webmanifest",
  icons: { apple: [{ url: "/pwa/rental-apple-touch-icon-180.png", sizes: "180x180" }] },
  appleWebApp: { capable: true, title: "Rental", statusBarStyle: "default", startupImage: PWA_SPLASH },
};

export default function ArendaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
