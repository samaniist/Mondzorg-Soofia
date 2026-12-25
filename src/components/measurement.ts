// One event per accepted request. Never pass form values to the Google tag.
const destination = "AW-11087819178/UzQGCPjYnIAdEKrjiqcp";
const tag = destination.split("/")[0];

// Keep only a coarse source in page memory across Next.js navigations.
// A campaign page alone is not proof of a paid click. No cookies or storage.
function entryChannel() {
  if (typeof window === "undefined") return "unknown";
  const url = new URL(window.location.href);
  const medium = url.searchParams.get("utm_medium")?.toLowerCase();
  if (medium && ["cpc", "ppc", "paidsearch", "gads"].includes(medium)) return "paid-search";
  if (medium === "organic") return "organic";
  if (/^\/(?:en\/)?welkom\/?$/.test(url.pathname)) return "campaign-page";
  if (!document.referrer) return "unknown";
  try {
    const ref = new URL(document.referrer);
    if (ref.origin === url.origin) return "unknown";
    return /(^|\.)(google\.(nl|com|de|be|co\.uk)|bing\.com|duckduckgo\.com|search\.yahoo\.com)$/.test(ref.hostname)
      ? "search-referral" : "referral";
  } catch {
    return "unknown";
  }
}

const entry = entryChannel();

export function getRequestChannel(consented: boolean) {
  if (consented) {
    const params = new URLSearchParams(location.search);
    if (["gclid", "wbraid", "gbraid"].some(key => !!params.get(key))) return "paid-search";
  }
  return entry;
}

declare global {
  interface Window { dataLayer?: IArguments[] }
}

function enqueue(...args: unknown[]) {
  // gtag consumes the arguments object, not an array.
  void args;
  // eslint-disable-next-line prefer-rest-params -- required by the gtag queue format
  (window.dataLayer ??= []).push(arguments);
}

export function recordAcceptedRequest(receipt: string | null) {
  const clean = new URL(location.pathname.startsWith("/en/") ? "/en/" : "/", location.origin);
  const query = new URLSearchParams(location.search);
  for (const key of ["gclid", "wbraid", "gbraid"]) {
    const value = query.get(key);
    if (value && /^[A-Za-z0-9._~-]{1,512}$/.test(value)) clean.searchParams.set(key, value);
  }
  const context = {
    page_location: clean.href,
    page_referrer: "",
    page_title: "Corridor",
    allow_ad_personalization_signals: false,
    allow_enhanced_conversions: false,
    send_page_view: false,
  };
  if (!document.getElementById("corridor-ads")) {
    enqueue("consent", "default", {
      ad_storage: "granted", ad_user_data: "granted",
      analytics_storage: "denied", ad_personalization: "denied",
    });
    enqueue("js", new Date());
    enqueue("config", tag, context);
    const script = document.createElement("script");
    script.id = "corridor-ads";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + tag;
    script.async = true;
    script.referrerPolicy = "no-referrer";
    document.head.appendChild(script);
  }
  enqueue("event", "conversion", {
    ...context, send_to: destination, transaction_id: receipt || crypto.randomUUID(),
  });
}
