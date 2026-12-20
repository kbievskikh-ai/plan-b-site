import RootShell from "@/components/RootShell";
export { metadata, viewport } from "@/app/_shared/root-metadata";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="ru" persist={false}>{children}</RootShell>;
}
