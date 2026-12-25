import Image from "next/image";
import Link from "next/link";
import { BookingChoice } from "@/components/experience";
import { ArrowUpRightIcon, ChevronDownIcon } from "@/components/ui-icons";
import { teamNl, teamEn } from "@/content/team";
import { localizedPath, type Locale } from "@/i18n/config";
import s from "./welcome.module.css";

const variants = {
  general: {
    nl: ["Uw tandarts in", "Veenendaal", "Meld u aan met uw contactgegevens. We nemen contact op om uw eerste bezoek aan de Wolweg 29 te plannen."],
    en: ["Your dentist in", "Veenendaal", "Leave your contact details and our team will be in touch to arrange your first visit at Wolweg 29."],
    photo: "/wp-content/uploads/2025/10/Cristian-Zandi.jpg",
    service: "",
  },
  family: {
    nl: ["Tandarts voor", "kinderen", "Uw kind mag eerst rondkijken en de stoel proberen. Vul als ouder of verzorger uw eigen contactgegevens in."],
    en: ["A dentist for", "your child", "Your child can look around and try the chair first. As a parent or guardian, please enter your own contact details."],
    photo: "/wp-content/uploads/2026/02/kindertandarts-veenendaal-poetsen.jpg",
    service: "/kindertandheelkunde/",
  },
  calm: {
    nl: ["Angst voor", "de tandarts?", "Ook na jaren zonder controle bent u welkom. We luisteren eerst en bespreken elke stap met u, op uw tempo."],
    en: ["Dental visits", "at your pace", "Even if it’s been years, you’re welcome here. We listen first and talk through each step with you."],
    photo: "/wp-content/uploads/2025/10/Mondzorgpraktijk-Veenendaal-001.jpg",
    service: "/behandelingen/angst-tandartsangst/",
  },
};

export function Welcome({ locale, variant }: { locale: Locale; variant: keyof typeof variants }) {
  const en = locale === "en";
  const item = variants[variant];
  const [title, accent, intro] = item[locale];
  const team = en ? teamEn : teamNl;

  const confirmation = en
    ? ["When is my appointment confirmed?", "Once we’ve agreed on a date and time together. Sending the form asks the practice to contact you."]
    : ["Wanneer staat mijn afspraak vast?", "Na uw aanvraag nemen we contact op. Uw afspraak staat vast zodra we samen een datum en tijd hebben afgesproken."];
  const family = en
    ? ["How do I register my child?", "Enter your own name and contact details. Tell us the visit is for your child when we contact you. You can leave your child’s details off the form."]
    : ["Hoe meld ik mijn kind aan?", "Vul uw eigen naam en contactgegevens in. Als we contact opnemen, kunt u aangeven dat de afspraak voor uw kind is. Gegevens van uw kind zijn hier niet nodig."];
  const calm = en
    ? ["Do I need to explain my anxiety online?", "No. You can leave the notes blank. When we contact you, tell us what would help you feel comfortable during your visit."]
    : ["Moet ik mijn tandartsangst online uitleggen?", "Nee, u mag de toelichting leeg laten. Als we contact opnemen, kunt u rustig vertellen wat u nodig heeft om u op uw gemak te voelen."];
  const existing = en
    ? ["I was a patient at Mondzorgpraktijk Veenendaal. Do I need to register again?", "Our name changed to Tandartspraktijk Corridor. Choose “Existing patient” to request a visit at the same address."]
    : ["Ik kwam bij Mondzorgpraktijk Veenendaal. Moet ik me opnieuw inschrijven?", "Onze praktijk heet nu Tandartspraktijk Corridor. Kies ‘Bestaande patiënt’ om een afspraak aan te vragen op hetzelfde adres."];
  const firstVisit = en
    ? ["What happens at my child’s first visit?", "Your child can explore the room and try out the chair. We explain what we’re doing in words your child understands, one step at a time."]
    : ["Hoe verloopt het eerste bezoek van mijn kind?", "Uw kind mag de kamer verkennen en in de stoel zitten. We leggen stap voor stap in kindertaal uit wat we doen."];
  const anxietySupport = en
    ? ["What if I haven’t seen a dentist in years?", "You’re welcome to start by discussing your concerns. We can agree on how much explanation you’d like and how to let us know when you need a break."]
    : ["Wat doet een tandarts voor bange mensen anders?", "We bespreken eerst waar u tegenop ziet. Samen spreken we af hoeveel uitleg u wilt en hoe u kunt aangeven dat u even wilt pauzeren."];
  const faq = variant === "family" ? [firstVisit, family, confirmation, existing]
    : variant === "calm" ? [anxietySupport, calm, confirmation, existing]
    : [confirmation, family, calm, existing];

  return (
    <main className={s.page} id="hoofdinhoud">
      <div className={s.grid}>
        <section className={s.intro} aria-labelledby="welcome-heading">
          <p className={s.label}>
            {en ? "New patients welcome" : "Nieuwe patiënten welkom"}
            <span>{variant === "general" ? "Wolweg 29" : "Veenendaal"}</span>
          </p>
          <h1 id="welcome-heading">{title} <em>{accent}</em></h1>
          <p className={s.copy}>{intro}</p>
          <figure className={s.photo} data-view={variant}>
            <Image
              src={item.photo}
              alt={variant === "general" ? team[0].name : ""}
              fill
              loading="eager"
              sizes="(max-width: 880px) 25vw, (max-width: 1360px) 42vw, 560px"
            />
            {variant === "general" && (
              <figcaption>{team[0].name}<span>{team[0].role}</span></figcaption>
            )}
          </figure>
        </section>

        <div id="aanvraag" className={s.form} tabIndex={-1}>
          <BookingChoice key={variant} locale={locale} initialTreatment={item.service} landing={variant} />
        </div>

        <div className={s.contact}>
          <a href="tel:+31318501376">{en ? "Call" : "Bel"} 0318 501 376</a>
          <a href="https://www.google.com/maps?cid=12290489061683577691" target="_blank" rel="noopener noreferrer">
            {en ? "Read Google reviews" : "Lees Google-reviews"} <ArrowUpRightIcon />
          </a>
        </div>
      </div>

      <div className={s.details}>
        <section className={s.practice} aria-labelledby="practice-heading">
          <h2 id="practice-heading">{en ? "Visit the practice" : "Onze praktijk"}</h2>
          <div className={s.address}>
            <address>Wolweg 29<br />3901 TD Veenendaal</address>
            <p>{en ? "Monday to Friday" : "Maandag t/m vrijdag"}<br />08:30 – 17:00</p>
          </div>
          <a className={s.link} href="https://www.google.com/maps/dir/?api=1&destination=Wolweg%2029%2C%203901%20TD%20Veenendaal" target="_blank" rel="noopener noreferrer">
            {en ? "Get directions" : "Plan uw route"} <ArrowUpRightIcon />
          </a>
          <div className={s.people}>
            {team.slice(0, 4).map(member => (
              <Image key={member.name} src={member.image} alt={member.name} width={80} height={80} />
            ))}
          </div>
          <Link className={s.link} href={localizedPath(locale, "/ons-team/")}>
            {en ? "Meet our team" : "Maak kennis met ons team"} <ArrowUpRightIcon />
          </Link>
        </section>
        <section className={s.faq} aria-labelledby="visit-heading">
          <h2 id="visit-heading">{en ? "Your first visit" : "Uw eerste bezoek"}</h2>
          {faq.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<ChevronDownIcon /></summary>
              <p>{answer}</p>
            </details>
          ))}
          <a className="button button-dark" href="#aanvraag">
            {en ? "Go to the form" : "Naar het formulier"} <ArrowUpRightIcon />
          </a>
        </section>
      </div>
    </main>
  );
}
