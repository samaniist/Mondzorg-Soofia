export const locales = ["nl", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "nl";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localizedPath(locale: Locale, href: string) {
  if (/^(?:[a-z]+:|#)/i.test(href)) return href;

  const match = href.match(/^([^?#]*)(.*)$/);
  const rawPath = match?.[1] || "/";
  const suffix = match?.[2] || "";
  const withoutLocale = publicPathFromLocalized(rawPath);

  if (locale === defaultLocale) return `${withoutLocale}${suffix}`;
  return `${withoutLocale === "/" ? "/en/" : `/en${withoutLocale}`}${suffix}`;
}

export function publicPathFromLocalized(pathname: string) {
  // Next can expose the internal /nl rewrite during static rendering.
  return pathname.replace(/^(?:\/(?:en|nl))+(?=\/|$)/, "") || "/";
}

// These articles have no English translation yet.
export const dutchOnly = new Set([
  "/kloppende-kiespijn-wat-doen/",
  "/wat-kost-de-tandarts-tarieven-2026/",
  "/tandenknarsen-bruxisme-oorzaken-en-oplossingen/",
]);
