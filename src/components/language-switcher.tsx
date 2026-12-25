"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { dutchOnly, localizedPath, publicPathFromLocalized, type Locale } from "@/i18n/config";
import { getTranslations } from "@/i18n/translations";

export function LanguageSwitcher({ locale, className = "" }: { locale: Locale; className?: string }) {
  const pathname = publicPathFromLocalized(usePathname());
  const props = { pathname, locale, className };
  if (pathname !== "/welkom/") return <LanguageLinks {...props} />;
  return <Suspense fallback={<LanguageLinks {...props} />}><VariantLinks {...props} /></Suspense>;
}

type SwitchProps = { pathname: string; locale: Locale; className: string };

function VariantLinks(props: SwitchProps) {
  const value = useSearchParams().get("v");
  const suffix = value === "2" || value === "3" ? "?v=" + value : "";
  return <LanguageLinks {...props} pathname={props.pathname + suffix} />;
}

function LanguageLinks({ pathname, locale, className }: SwitchProps) {
  const copy = getTranslations(locale);

  return (
    <nav className={`language-switcher ${className}`.trim()} aria-label={copy.switchLanguage}>
      <Link
        aria-current={locale === "nl" ? "page" : undefined}
        href={localizedPath("nl", pathname)}
        hrefLang="nl"
        lang="nl"
      >
        NL
      </Link>
      <span aria-hidden="true" />
      <Link
        aria-current={locale === "en" ? "page" : undefined}
        href={localizedPath("en", dutchOnly.has(pathname) ? "/blog/" : pathname)}
        hrefLang="en"
        lang="en"
      >
        EN
      </Link>
    </nav>
  );
}
