import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { Welcome } from "./welcome";

export async function generateMetadata({ params, searchParams }: PageProps<"/[lang]/welkom">) {
  const { lang } = await params;
  const { v } = await searchParams;
  const en = lang === "en";
  const title = v === "2" ? (en ? "Children’s dentist in Veenendaal" : "Tandarts voor kinderen in Veenendaal")
    : v === "3" ? (en ? "Dental anxiety care in Veenendaal" : "Hulp bij tandartsangst in Veenendaal")
    : (en ? "Dentist in Veenendaal" : "Tandarts Veenendaal");
  return { title: title + " | Tandartspraktijk Corridor", robots: { index: false, follow: true } };
}

export default async function Landing({ params, searchParams }: PageProps<"/[lang]/welkom">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { v } = await searchParams;
  return <Welcome locale={lang} variant={v === "2" ? "family" : v === "3" ? "calm" : "general"} />;
}
