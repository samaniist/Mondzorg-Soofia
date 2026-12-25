import { dutchOnly } from "@/i18n/config";
import { treatmentImages } from "@/content/treatment-images";
import { teamNl, teamEn } from "@/content/team";
import Image from "next/image";
import Link from "next/link";
import {
  BlogPost,
  CallToAction,
  EditorialFlag,
  FaqBlock,
  PageHeader,
  RichContent,
  TeamMemberCard,
} from "@/components/content-components";
import { BookingChoice, TreatmentIndex, type TreatmentPreview } from "@/components/experience";
import { ArrowUpRightIcon } from "@/components/ui-icons";
import {
  contentForPage,
  displayTitle,
  getPage,
  getWordPressItem,
  localMediaPath,
  pages,
  postSlugs,
  richTextHtml,
  type ExportedPage,
} from "@/content/content";
import { localizedPath, type Locale } from "@/i18n/config";

import { treatmentsNl, treatmentsEn } from "@/content/treatment-options";

function getTreatmentPreviews(locale: Locale): TreatmentPreview[] {
  const treatments = locale === "en" ? treatmentsEn : treatmentsNl;
  return treatments.map(([name, path, description, fallback]) => {
  const treatmentPage = getPage(path, locale);
  return {
    name,
    href: localizedPath(locale, path),
    description,
    image: treatmentImages[path] ?? fallback,
    imageAlt: treatmentPage?.images[0]?.alt || (locale === "en" ? `${name} at Tandartspraktijk Corridor` : `${name} bij Tandartspraktijk Corridor`),
  };
  });
}

export function TreatmentsOverview({ page, locale }: { page: ExportedPage; locale: Locale }) {
  const treatmentPreviews = getTreatmentPreviews(locale);
  const en = locale === "en";
  return (
    <main id="hoofdinhoud" className="page-layout overview-page">
      <div className="shell overview-hero">
        <PageHeader page={page} eyebrow={en ? "From prevention to restoration" : "Van preventie tot herstel"} intro={en ? "Explore our preventive, restorative and cosmetic treatments for a healthy smile." : "Bekijk onze behandelingen voor preventie, herstel en een gezonde glimlach."} />
        <figure data-reveal>
          <Image alt={en ? "Dental examination" : "Tandheelkundige controle"} fill priority sizes="(max-width: 768px) 100vw, 42vw" src={treatmentImages["/behandelingen/periodieke-controles/"]} />
        </figure>
      </div>
      <section className="shell overview-index" data-reveal aria-labelledby="treatment-index-title">
        <div className="section-heading split-heading">
          <div><p className="eyebrow">{en ? "Treatment index" : "Behandelindex"}</p><h2 id="treatment-index-title">{en ? <>Dental care at <em>your pace.</em></> : <>Mondzorg in uw <em>tempo.</em></>}</h2></div>
          <p>{en ? "Select a treatment for clear information about our approach, the process and common questions." : "Open een behandeling voor heldere uitleg over de aanpak, het verloop en veelgestelde vragen."}</p>
        </div>
        <TreatmentIndex locale={locale} treatments={treatmentPreviews} />
      </section>
      <div className="shell"><CallToAction locale={locale} /></div>
    </main>
  );
}

export function TeamOverview({ page, locale }: { page: ExportedPage; locale: Locale }) {
  const en = locale === "en";
  const team = en ? teamEn : teamNl;
  return (
    <main id="hoofdinhoud" className="page-layout team-overview">
      <div className="shell team-overview-header">
        <PageHeader page={page} eyebrow={en ? "People caring for people" : "Mensen voor mensen"} intro={en ? "A skilled and committed team that makes time for your story." : "Een deskundig en betrokken team, met aandacht voor uw verhaal."} />
        <p className="team-intro-note" data-reveal>{en ? "Trust grows when you know who is there for you." : "Vertrouwen groeit wanneer u weet wie er voor u klaarstaat."}</p>
      </div>
      <EditorialFlag page={page} />
      <section className="shell team-page-grid" aria-label={en ? "Team members" : "Teamleden"}>
        {team.map((member) => <TeamMemberCard key={member.name} {...member} locale={locale} />)}
      </section>
      <section className="shell team-values" data-reveal>
        <p className="eyebrow">{en ? "How we work" : "Onze manier van werken"}</p>
        <p>{en ? "Listen calmly. Explain clearly. Treat carefully." : "Rustig luisteren. Helder uitleggen. Zorgvuldig behandelen."}</p>
      </section>
    </main>
  );
}

export function BlogArchive({ page, locale }: { page: ExportedPage; locale: Locale }) {
  const en = locale === "en";
  const posts = pages
    .filter((candidate) => !en || !dutchOnly.has(candidate.path))
    .filter((candidate) => postSlugs.has(candidate.path.split("/").filter(Boolean).at(-1) ?? ""))
    .map((candidate) => getPage(candidate.path, locale) ?? candidate);
  return (
    <main id="hoofdinhoud" className="page-layout blog-archive">
      <div className="shell blog-archive-heading">
        <PageHeader page={page} eyebrow="Journal" intro={en ? "Practical information and advice about oral health." : "Praktische uitleg en advies over mondgezondheid."} />
        <p data-reveal>{en ? "Information to help you make confident choices about your own and your family's oral health." : "Informatie om met vertrouwen keuzes te maken voor uw mondgezondheid en die van uw gezin."}</p>
      </div>
      <section className="shell editorial-post-grid" aria-label={en ? "Articles" : "Artikelen"}>
        {posts.map((post, index) => {
          const href = new URL(post.url).pathname;
          const image = post.images[0];
          const item = getWordPressItem(href);
          return (
            <article className={index === 0 ? "post-card post-card-featured" : "post-card"} data-reveal key={post.url}>
              <Link data-directional href={localizedPath(locale, href)}>
                {image ? (
                  <figure><Image alt={image.alt || displayTitle(post.title)} fill sizes={index === 0 ? "(max-width: 768px) 100vw, 62vw" : "(max-width: 768px) 100vw, 31vw"} src={localMediaPath(image.src)} /></figure>
                ) : null}
                <div>
                  <p className="eyebrow">{item?.date ? new Intl.DateTimeFormat(en ? "en-GB" : "nl-NL", { dateStyle: "long" }).format(new Date(item.date)) : (en ? "Oral health" : "Mondgezondheid")}</p>
                  <h2>{displayTitle(post.title)}</h2>
                  {post.metaDescription ? <p>{post.metaDescription}</p> : null}
                  <span className="arrow-link">{en ? "Read article" : "Lees artikel"} <ArrowUpRightIcon /></span>
                </div>
              </Link>
            </article>
          );
        })}
      </section>
    </main>
  );
}

export function BookingPage({ page, locale }: { page: ExportedPage; locale: Locale }) {
  const en = locale === "en";
  return (
    <main id="hoofdinhoud" className="page-layout booking-page">
      <div className="shell booking-intro">
        <PageHeader page={page} eyebrow={en ? "Welcome" : "Welkom"} intro={en ? "Choose below whether you are already a patient or would like to register with our practice." : "Kies hieronder of u al patiënt bent of zich bij onze praktijk wilt inschrijven."} />
        <aside data-reveal>
          <p className="eyebrow">{en ? "Prefer personal contact?" : "Liever persoonlijk contact?"}</p>
          <p>{en ? "Call" : "Bel"} <a href="tel:+31318501376">0318 501376</a> {en ? "or email" : "of mail naar"} <a href="mailto:info@tandarts-corridor.nl">info@tandarts-corridor.nl</a>.</p>
        </aside>
      </div>
      <div className="shell" data-reveal><BookingChoice locale={locale} /></div>
    </main>
  );
}

export function ContactPage({ page, locale }: { page: ExportedPage; locale: Locale }) {
  const en = locale === "en";
  return (
    <main id="hoofdinhoud" className="page-layout contact-page">
      <div className="shell contact-heading">
        <PageHeader page={page} eyebrow={en ? "We are here to help" : "Wij zijn klaar om u te helpen"} intro={en ? "Tandartspraktijk Corridor was formerly Mondzorgpraktijk Veenendaal. Our address is still Wolweg 29." : "Tandartspraktijk Corridor heette voorheen Mondzorgpraktijk Veenendaal. U vindt ons nog steeds aan de Wolweg 29."} />
      </div>
      <section className="shell contact-grid">
        <div className="contact-details" data-reveal>
          <p className="eyebrow">{en ? "Contact details" : "Contactmogelijkheden"}</p>
          <address>
            <p><span>{en ? "Visit" : "Bezoek"}</span><strong>Wolweg 29<br />3901 TD Veenendaal</strong></p>
            <p><span>{en ? "Phone" : "Telefoon"}</span><a href="tel:+31318501376">0318 501376</a></p>
            <p><span>Email</span><a href="mailto:info@tandarts-corridor.nl">info@tandarts-corridor.nl</a></p>
          </address>
          <p className="contact-note">{en ? "Monday to Friday, 08:30–17:00. Closed at weekends." : "Maandag t/m vrijdag van 08:30 tot 17:00 uur. In het weekend gesloten."}</p>
          <Link className="button" data-magnetic href={localizedPath(locale, "/maak-een-afspraak-1/")}>{en ? "Make an appointment" : "Maak een afspraak"} <ArrowUpRightIcon /></Link>
        </div>
        <div className="map-frame" data-reveal>
          <iframe
            allowFullScreen
            aria-label={en ? "Map showing the location of Tandartspraktijk Corridor" : "Kaart met de locatie van Tandartspraktijk Corridor"}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d19640.262026440534!2d5.558256!3d52.024501!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c65315268335cd%3A0xaa9096af0d79435b!2sTandartspraktijk%20Corridor!5e0!3m2!1snl!2snl!4v1758538760195!5m2!1snl!2snl"
            title={en ? "Tandartspraktijk Corridor on Google Maps" : "Tandartspraktijk Corridor op Google Maps"}
          />
        </div>
      </section>
      <section className="shell contact-emergency" data-reveal>
        <p className="eyebrow">{en ? "Emergency care outside our opening hours" : "Spoed buiten onze openingstijden"}</p>
        <h2>Dental365 Ede</h2>
        <p>Telefoonweg 46, 6712 GD Ede · <a href="tel:09001515">0900 1515</a></p>
      </section>
    </main>
  );
}

export function GenericPage({ page, locale }: { page: ExportedPage; locale: Locale }) {
  const path = new URL(page.url).pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  const en = locale === "en";
  const { html, faqs } = contentForPage(path, locale);
  const item = getWordPressItem(path);
  if (postSlugs.has(item?.slug ?? "")) {
    return <BlogPost locale={locale} page={page} html={html} faqs={faqs} date={item?.date} />;
  }
  const image = page.images[0];
  const isInformation = path === "/informatie/";
  return (
    <main id="hoofdinhoud" className="page-layout generic-page">
      <div className="shell generic-page-hero">
        <PageHeader page={page} eyebrow="Tandartspraktijk Corridor" />
        {image ? <figure data-reveal><Image alt={image.alt || displayTitle(page.title)} fill priority sizes="(max-width: 768px) 100vw, 44vw" src={localMediaPath(image.src)} /></figure> : null}
      </div>
      <div className="shell article-content-grid">
        <aside className="article-side" data-reveal>
          <p className="eyebrow">{en ? "Personal care" : "Persoonlijke zorg"}</p>
          <p>{en ? "Do you have questions about this information? Our team will be happy to help." : "Heeft u vragen over deze informatie? Ons team denkt graag met u mee."}</p>
          <a className="arrow-link" href="tel:+31318501376">{en ? "Call 0318 501376" : "Bel 0318 501376"} <ArrowUpRightIcon /></a>
        </aside>
        <div>
          <EditorialFlag page={page} />
          {isInformation ? (
            <section className="rich-content">
              <h2>{en ? "Dental fees" : "Tandartskosten"}</h2>
              <p>
                <Link href="/wat-kost-de-tandarts-tarieven-2026/" hrefLang="nl">
                  {en ? "Read the 2026 dental fees guide in Dutch" : "Bekijk de tarieven en vergoedingen voor 2026"}
                </Link>
              </p>
              <p>
                <Link href={localizedPath(locale, "/contact/")}>
                  {en ? "Ask the practice about fees, insurance or payment" : "Stel een vraag over kosten, verzekering of betaling"}
                </Link>
              </p>
            </section>
          ) : <RichContent html={html || richTextHtml(page.text)} locale={locale} />}
          <FaqBlock items={isInformation ? faqs.filter(({ question }) => question !== "Tarieven") : faqs} locale={locale} />
        </div>
      </div>
    </main>
  );
}
