import HomePage from "@/components/HomePage";
import { homeMetadata } from "@/lib/home-seo";

// ISR: каталог обновляется раз в 5 минут, HTML всё равно приходит готовым (виден краулерам без JS).
export const revalidate = 300;
export const metadata = homeMetadata("en");

export default function Page() {
  return <HomePage lang="en" />;
}
