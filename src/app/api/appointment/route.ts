import { treatmentsNl } from "@/content/treatment-options";
import nodemailer from "nodemailer";

const recipient = "swallper@gmail.com";
const acceptedChannels = new Set(["paid-search", "organic", "campaign-page", "search-referral", "referral"]);
const emailPattern = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/;

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && new URL(request.url).origin !== origin) return new Response(null, {status: 403});
  if (!request.headers.get("content-type")?.startsWith("application/json")) return new Response(null, {status: 415});
  const raw = await request.text();
  if (raw.length > 5000) return new Response(null, {status: 413});
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return new Response(null, {status: 400});
  }
  if (!data || typeof data !== "object") return new Response(null, {status: 400});
  const {name, phone, email, patient, website} = data;
  if (website || typeof name !== "string" || !name.trim() || name.length > 100 || /[\r\n]/.test(name) ||
      typeof phone !== "string" || !/^[+\d ().-]{6,30}$/.test(phone) || phone.replace(/\D/g, "").length < 6 ||
      typeof email !== "string" || email.length > 254 || !emailPattern.test(email) ||
      !["afspraak", "inschrijven"].includes(patient)) return new Response(null, {status: 422});

  const { treatment, notes = "" } = data;
  const treatmentName = treatment === "advies" ? "Advies gevraagd" :
    treatment === "anders" ? "Iets anders" : treatmentsNl.find(([, path]) => path === treatment)?.[0];
  if ((treatment !== undefined && !treatmentName) || typeof notes !== "string" || notes.length > 1000) {
    return new Response(null, {status: 422});
  }

  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  const port = Number(process.env.SMTP_PORT || 587);
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return new Response(null, {status: 503});
  const mail = nodemailer.createTransport({
    host: SMTP_HOST, port, secure: port === 465, requireTLS: true,
    auth: {user: SMTP_USER, pass: SMTP_PASS},
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000,
  });
  const receipt = crypto.randomUUID().replaceAll("-", "").slice(0, 16);
  const source = data.landing === "general" ? "Welkom 1" : data.landing === "family" ? "Welkom 2"
    : data.landing === "calm" ? "Welkom 3" : "Afspraakpagina";
  const channel = acceptedChannels.has(data.channel) ? data.channel : "unknown";
  const kind = patient === "afspraak" ? "Bestaande patiënt" : "Nieuwe patiënt";
  try {
    const result = await mail.sendMail({
      from: {name: "Tandartspraktijk Corridor", address: SMTP_USER}, to: recipient,
      replyTo: {name: name.trim(), address: email},
      subject: "Afspraakaanvraag | Tandartspraktijk Corridor - " + receipt,
      text: [kind, "Formulier: " + source, "Kanaal: " + channel, "", "Naam: " + name.trim(), "Telefoon: " + phone.trim(), "E-mail: " + email, "", "Behandeling: " + (treatmentName ?? "Niet opgegeven"),
        ...(notes.trim() ? ["Toelichting:", notes.trim()] : [])].join("\n"),
    });
    if (result.accepted.includes(recipient)) {
      // Only count SMTP-accepted requests. No contact data, form contents, URLs,
      // campaign IDs, receipt IDs or free text in the operational metric.
      console.info("corridor.accepted", JSON.stringify({
        day: new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Amsterdam" }).format(new Date()),
        kind: patient === "afspraak" ? "existing" : "new",
        channel,
      }));
      return new Response(null, {status: 204, headers: { "X-Request-Receipt": receipt }});
    }
  } catch {
    // The form retains entered details if the mail provider does not confirm acceptance.
  }
  return new Response(null, {status: 502});
}
