import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { Welcome } from "./welcome";

export const metadata = {
  title: "Tandarts in Veenendaal | Tandartspraktijk Corridor",
  robots: { index: false, follow: true },
};

export default async function Landing({ params, searchParams }: PageProps<"/[lang]/welkom">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { v } = await searchParams;
  return <Welcome locale={lang} variant={v === "2" ? "family" : v === "3" ? "calm" : "general"} />;
}
