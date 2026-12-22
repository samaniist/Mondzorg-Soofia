import Image from "next/image";
import Link from "next/link";
import { BookingChoice } from "@/components/experience";
import { teamNl, teamEn } from "@/content/team";
import { localizedPath, type Locale } from "@/i18n/config";
import { ArrowUpRightIcon } from "@/components/ui-icons";
import s from "./welcome.module.css";

const variants = {
  general: {
    nl: ["Uw tandarts in", "Veenendaal", "Nieuwe tandarts in Veenendaal gezocht? Meld u aan bij Tandartspraktijk Corridor aan de Wolweg 29. We nemen contact op om uw eerste afspraak te plannen."],
    en: ["Your dentist in", "Veenendaal", "Looking for a new dentist? At Wolweg 29, we take the time to get to know you."],
    photo: "/wp-content/uploads/2025/10/Cristian-Zandi.jpg",
    service: "",
  },
  family: {
    nl: ["Tandarts voor", "kinderen", "Eerste tandartsbezoek in Veenendaal? Bij Corridor mag uw kind eerst rondkijken en de stoel proberen. Vul als ouder uw eigen contactgegevens in."],
    en: ["Your child’s", "first visits", "A look around, a turn in the chair. We give children time to feel comfortable at our Veenendaal practice."],
    photo: "/wp-content/uploads/2026/02/kindertandarts-veenendaal-poetsen.jpg",
    service: "/kindertandheelkunde/",
  },
  calm: {
    nl: ["Angst voor", "de tandarts?", "Bij Corridor in Veenendaal bepaalt u het tempo. Ook als u al jaren niet bent geweest, luisteren we eerst en bespreken we elke stap vooraf."],
    en: ["Dental visits", "at your pace", "Nervous about coming back? Tell us what helps. We can talk through each step and take time for your questions."],
    photo: "/wp-content/uploads/2025/10/Mondzorgpraktijk-Veenendaal-001.jpg",
    service: "/behandelingen/angst-tandartsangst/",
  },
};

export function Welcome({ locale, variant }: { locale: Locale; variant: keyof typeof variants }) {
  const en = locale === "en";
  const item = variants[variant];
  const [title, accent, intro] = item[locale];
  const faq = en ? [
    ["When is my appointment confirmed?", "We contact you to agree on a date and time. Sending a request does not reserve a time slot."],
    ["Can I register my child?", "Yes. Enter your own contact details and select paediatric dentistry. We will discuss your child’s visit with you."],
    ["What if I feel anxious?", "Let us know when we call. We can discuss what makes you nervous and how you would like us to explain each step."],
    ["Is this the same practice?", "Yes. Mondzorgpraktijk Veenendaal is now Tandartspraktijk Corridor. Our address and telephone number are unchanged."],
  ] : [
    ["Wanneer staat mijn afspraak vast?", "Na uw aanvraag nemen we contact op. Uw afspraak staat vast zodra we samen een datum en tijd hebben afgesproken."],
    ["Kan ik mijn kind aanmelden?", "Ja. Vul uw eigen contactgegevens in en kies Kindertandheelkunde. Als we u bellen, bespreken we de afspraak voor uw kind."],
    ["Ik zie op tegen de behandeling. Wat kan ik doen?", "Vertel het ons wanneer we u bellen. We bespreken wat u spannend vindt en hoeveel uitleg u bij elke stap wilt."],
    ["Is dit dezelfde praktijk als voorheen?", "Ja. Mondzorgpraktijk Veenendaal heet nu Tandartspraktijk Corridor. Ons adres en telefoonnummer zijn hetzelfde gebleven."],
  ];
  if (variant === "calm") {
    faq.unshift(en
      ? ["Do I need to describe my anxiety online?", "No. Leave the optional notes blank if you prefer. You can talk to us when we call to arrange your visit."]
      : ["Moet ik mijn tandartsangst op het formulier uitleggen?", "Nee. U mag de toelichting leeg laten. Als we contact opnemen om uw afspraak te plannen, kunt u rustig vertellen wat u nodig heeft."]);
  }
  if (variant === "family") {
    faq.unshift(en
      ? ["Whose details should I enter?", "Use the parent’s or guardian’s phone number and email. No personal details about your child are needed here."]
      : ["Welke gegevens vul ik als ouder in?", "Vul uw eigen naam, telefoonnummer en e-mailadres in. Gegevens van uw kind zijn hier niet nodig."]);
  }
  return <main className={s.page} id="hoofdinhoud">
    <div className={s.grid}>
      <section className={s.intro}>
        <p className={s.label}>{en ? "New patients welcome" : "Nieuwe patiënten welkom"} · Veenendaal</p>
        <h1>{title}<br/><em>{accent}</em></h1>
        <p className={s.copy}>{intro}</p>
        <a className={s.jump} href="#aanvraag">{en ? "Request a visit" : "Afspraak aanvragen"} <span>↓</span></a>
        <figure className={s.photo} data-view={variant}>
          <Image src={item.photo} alt={variant === "general" ? "Cristian Zandi" : ""} fill priority sizes="(max-width: 880px) 100vw, 46vw" />
          {variant === "general" && <figcaption>Cristian Zandi <span>{en ? "Dental hygienist & practice owner" : "Mondhygiënist & praktijkeigenaar"}</span></figcaption>}
        </figure>
        <div className={s.proof}>
          <a href="https://www.google.com/maps?cid=12290489061683577691" target="_blank" rel="noopener noreferrer"><b>★</b> {en ? "4.8" : "4,8"} / 5 · 76 Google-reviews ↗</a>
          <a href="tel:+31318501376">0318 501 376</a>
        </div>
      </section>
      <div id="aanvraag" className={s.form}>
        <BookingChoice locale={locale} initialTreatment={item.service} landing={variant} />
      </div>
    </div>
    <section className={s.band}>
      <div><p className={s.label}>{en ? "Visit us" : "Onze praktijk"}</p>
        <h2>Wolweg 29</h2><p>3901 TD Veenendaal<br/>{en ? "Mon – Fri" : "Ma – vr"} · 08:30 – 17:00</p>
        <a href="https://www.google.com/maps/dir/?api=1&destination=Wolweg%2029%2C%203901%20TD%20Veenendaal" target="_blank" rel="noopener noreferrer">{en ? "Directions" : "Plan uw route"} ↗</a>
      </div>
      <div><p className={s.label}>{en ? "Meet our team" : "Maak kennis met ons team"}</p>
        <div className={s.people}>{(en ? teamEn : teamNl).slice(0,4).map(member=><figure key={member.name}><Image src={member.image} alt="" width={100} height={100}/><figcaption>{member.name.split(" ")[0]}</figcaption></figure>)}</div>
        <Link href={localizedPath(locale, "/ons-team/")}>{en ? "See the full team" : "Bekijk het hele team"} ↗</Link>
      </div>
    </section>
    <section className={s.faq}>
      <h2>{en ? "Your first visit" : "Uw eerste bezoek"}</h2>
      {faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      <a className="button" href="#aanvraag">{en ? "Request a visit" : "Afspraak aanvragen"} <ArrowUpRightIcon /></a>
    </section>
  </main>;
}
