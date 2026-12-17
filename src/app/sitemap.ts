import type { MetadataRoute } from "next";
import { getPage, isIndexable, localMediaPath, modifiedForPath, pages, redirectPaths, SITE_URL } from "@/content/content";
import { dutchOnly, localizedPath, locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages
    .filter((page) => isIndexable(page) && !redirectPaths.has(page.path))
    .flatMap(({ path }) => {
      const images = getPage(path)?.images.map(({ src }) =>
        new URL(localMediaPath(src), SITE_URL).href
      );
      return locales
        .filter((locale) => locale === "nl" || !dutchOnly.has(path))
        .map((locale) => ({
          url: new URL(localizedPath(locale, path), SITE_URL).href,
          lastModified: modifiedForPath(path),
          images,
        }));
    });
}
