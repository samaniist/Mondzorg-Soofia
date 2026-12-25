import type { Metadata } from "next";
import { localMediaPath, SITE_URL, type ExportedPage } from "./content";
import { dutchOnly, localizedPath, publicPathFromLocalized, type Locale } from "@/i18n/config";

const descriptionOverrides: Record<string, string> = {
  "/maak-een-afspraak-1/":
    "Nieuw bij Tandartspraktijk Corridor in Veenendaal? Meld u online aan. Bent u al patiënt? Vraag een afspraak aan. Wij nemen contact op om een datum te plannen.",
  "/contact/":
    "Tandartspraktijk Corridor, voorheen Mondzorgpraktijk Veenendaal, zit aan de Wolweg 29. Bekijk de route en openingstijden of vraag een afspraak aan.",
  "/de-praktijk/":
    "Maak kennis met Tandartspraktijk Corridor aan de Wolweg 29 in Veenendaal. Lees hoe we de mondzorg afstemmen op uw wensen en tempo.",
  "/behandelingen/tanden-trekken-extracties/":
    "Wanneer een tand niet behouden kan worden, zorgen we voor een rustige extractie met duidelijke uitleg en persoonlijke nazorg in Veenendaal.",
  "/ons-team/cristian-zandi/":
    "Maak kennis met Cristian Zandi, geregistreerd mondhygiënist en praktijkeigenaar bij Tandartspraktijk Corridor.",
};

const englishDescriptions: Record<string, string> = {
  "/":
    "Looking for a dentist in Veenendaal? Tandartspraktijk Corridor welcomes new patients at Wolweg 29. Meet the team or request a first appointment.",
  "/maak-een-afspraak-1/":
    "Register as a new patient at Tandartspraktijk Corridor in Veenendaal or request a return visit. Our team will contact you to arrange a date and time.",
  "/contact/":
    "Find Tandartspraktijk Corridor, formerly Mondzorgpraktijk Veenendaal, at Wolweg 29. Check opening hours, get directions or request an appointment.",
  "/de-praktijk/":
    "Meet Tandartspraktijk Corridor at Wolweg 29 in Veenendaal. Read how our team adapts dental care to your needs and pace.",
  "/blog/":
    "Read practical guides from Tandartspraktijk Corridor in Veenendaal on dental check-ups, children's first visits, fillings, veneers and oral hygiene.",
};

export function metadataForPage(page: ExportedPage, locale: Locale = "nl"): Metadata {
  const localizedPagePath = new URL(page.url).pathname;
  const path = publicPathFromLocalized(localizedPagePath);
  const index = !page.robots.toLowerCase().includes("noindex");
  const follow = !page.robots.toLowerCase().includes("nofollow");
  const overrides = locale === "nl" ? descriptionOverrides : englishDescriptions;
  const description = overrides[path] || page.metaDescription || undefined;
  const image = page.images[0]?.src && new URL(localMediaPath(page.images[0].src), SITE_URL).href;
  const canonicalPath = localizedPath(locale, path);
  const canonical = `${SITE_URL}${canonicalPath === "/" ? "" : canonicalPath}`;
  const dutchUrl = `${SITE_URL}${path === "/" ? "" : path}`;
  const englishPath = localizedPath("en", path);
  const englishUrl = `${SITE_URL}${englishPath}`;

  return {
    title: page.title,
    description,
    alternates: {
      canonical,
      languages: {
        "nl-NL": dutchUrl,
        ...(dutchOnly.has(path) ? {} : { en: englishUrl }),
        "x-default": dutchUrl,
      },
    },
    robots: {
      index,
      follow,
      googleBot: {
        index,
        follow,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_GB" : "nl_NL",
      alternateLocale: locale === "en" ? ["nl_NL"] : ["en_GB"],
      url: canonical,
      siteName: "Tandartspraktijk Corridor",
      title: page.title,
      description,
      images: image ? [{ url: image, alt: page.images[0]?.alt || page.title }] : [],
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: page.title,
      description,
      images: image ? [image] : [],
    },
  };
}
