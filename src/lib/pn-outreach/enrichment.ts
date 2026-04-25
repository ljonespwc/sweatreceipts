export type WebsiteEnrichment = {
  raw_website: string | null;
  normalized_website: string | null;
  website_status: "invalid" | "timeout" | "dead" | "parked" | "live";
  http_status: number | null;
  final_url: string | null;
  page_title: string | null;
  meta_description: string | null;
  hero_text: string | null;
  services_text: string | null;
  homepage_focus: string | null;
  detected_signals: string;
  social_links: string;
  booking_links: string;
  response_ms: number;
  error: string | null;
};

const SIGNALS = [
  ["online_coaching", ["online coaching", "online coach", "virtual coaching", "remote coaching"]],
  ["nutrition", ["nutrition", "macros", "meal plan", "habit-based"]],
  ["strength", ["strength", "barbell", "powerlifting", "strength training"]],
  ["weight_loss", ["weight loss", "fat loss", "lose weight"]],
  ["body_recomp", ["body recomposition", "recomposition", "body comp"]],
  ["transformation", ["transformation", "before and after", "client results", "success stories", "testimonials"]],
  ["booking", ["book a call", "book a consult", "free consultation", "discovery call"]],
] as const;

const SOCIAL_DOMAINS = [
  "instagram.com",
  "facebook.com",
  "youtube.com",
  "tiktok.com",
  "linkedin.com",
];

const BOOKING_DOMAINS = [
  "calendly.com",
  "acuityscheduling.com",
  "practicebetter.io",
  "trainerize.com",
  "procoach.app",
  "typeform.com",
  "jotform.com",
];

function normalizeWebsite(raw: string | null) {
  if (!raw) return null;
  let value = raw.trim().replace(/%20/g, "").replace(/\s+/g, "");
  if (!value || /^n\/?a$/i.test(value)) return null;
  if (!/^https?:\/\//i.test(value)) value = `https://${value}`;

  try {
    return new URL(value).toString();
  } catch {
    return null;
  }
}

function stripHtml(html: string) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function firstMatch(html: string, patterns: RegExp[]) {
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match?.[1]) return match[1].replace(/\s+/g, " ").trim();
  }
  return null;
}

function allMatches(html: string, pattern: RegExp, limit = 8) {
  const values: string[] = [];
  let match;
  while ((match = pattern.exec(html)) !== null && values.length < limit) {
    const text = stripHtml(match[1] ?? "");
    if (text) values.push(text);
  }
  return values;
}

function compact(value: string | null, maxLength = 500) {
  if (!value) return null;
  const text = value.replace(/\s+/g, " ").trim();
  return text.length > maxLength ? `${text.slice(0, maxLength - 1).trim()}...` : text;
}

function extractHomepageEvidence(html: string, title: string | null, description: string | null) {
  if (!html) {
    return { hero_text: null, services_text: null, homepage_focus: null };
  }

  const h1s = allMatches(html, /<h1[^>]*>([\s\S]*?)<\/h1>/gi, 3);
  const h2s = allMatches(html, /<h2[^>]*>([\s\S]*?)<\/h2>/gi, 6);
  const heroText = compact([...h1s, ...h2s].join(" | "), 600);

  const pageText = stripHtml(html);
  const sentences = pageText
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
  const serviceSentences = sentences.filter((sentence) =>
    /coach|coaching|program|service|nutrition|fitness|strength|weight|consult|training|transformation/i.test(sentence),
  );
  const servicesText = compact(serviceSentences.slice(0, 4).join(" "), 500);

  const focusParts = [description, h1s[0], h2s[0], title].filter(Boolean);
  return {
    hero_text: heroText,
    services_text: servicesText,
    homepage_focus: compact(focusParts.join(" | "), 700),
  };
}

function uniqueJson(values: string[]) {
  return JSON.stringify([...new Set(values)].sort());
}

function normalizeUsefulLink(href: string, domains: string[]) {
  try {
    const url = new URL(href);
    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    if (!domains.some((domain) => host === domain || host.endsWith(`.${domain}`))) {
      return null;
    }

    if (host.includes("instagram.com")) {
      const firstSegment = url.pathname.split("/").filter(Boolean)[0];
      if (!firstSegment || ["p", "reel", "tv", "stories"].includes(firstSegment)) return null;
      return `https://www.instagram.com/${firstSegment}/`;
    }

    if (host.includes("facebook.com")) {
      const firstSegment = url.pathname.split("/").filter(Boolean)[0];
      if (!firstSegment || ["share", "sharer", "plugins", "dialog"].includes(firstSegment)) return null;
      return `https://www.facebook.com/${firstSegment}`;
    }

    return url.toString();
  } catch {
    return domains.some((domain) => href.toLowerCase().includes(domain)) ? href : null;
  }
}

function extractLinks(html: string, domains: string[]) {
  const links: string[] = [];
  const re = /href=["']([^"']+)["']/gi;
  let match;
  while ((match = re.exec(html)) !== null) {
    const usefulLink = normalizeUsefulLink(match[1].trim(), domains);
    if (usefulLink) links.push(usefulLink);
  }
  return uniqueJson(links);
}

function detectSignals(text: string) {
  const haystack = text.toLowerCase();
  const found: string[] = [];
  for (const [key, terms] of SIGNALS) {
    if (terms.some((term) => haystack.includes(term))) found.push(key);
  }
  return uniqueJson(found);
}

function classifyStatus({
  normalizedWebsite,
  error,
  httpStatus,
  html,
}: {
  normalizedWebsite: string | null;
  error: string | null;
  httpStatus: number | null;
  html: string;
}): WebsiteEnrichment["website_status"] {
  if (!normalizedWebsite) return "invalid";
  if (error === "timeout") return "timeout";
  if (error) return "dead";
  if (!httpStatus || httpStatus >= 500) return "dead";
  if (httpStatus >= 400) return "dead";

  const text = stripHtml(html).toLowerCase();
  const parkedSignals = [
    "domain is parked",
    "buy this domain",
    "domain for sale",
    "parkingcrew",
    "sedo domain parking",
    "godaddy.com/domainsearch",
  ];
  if (parkedSignals.some((signal) => text.includes(signal))) return "parked";
  return "live";
}

export async function checkWebsite(rawWebsite: string | null, timeoutMs = 10000): Promise<WebsiteEnrichment> {
  const normalizedWebsite = normalizeWebsite(rawWebsite);
  const started = Date.now();
  if (!normalizedWebsite) {
    return {
      raw_website: rawWebsite,
      normalized_website: null,
      website_status: "invalid",
      http_status: null,
      final_url: null,
      page_title: null,
      meta_description: null,
      hero_text: null,
      services_text: null,
      homepage_focus: null,
      detected_signals: "[]",
      social_links: "[]",
      booking_links: "[]",
      response_ms: 0,
      error: "Invalid URL",
    };
  }

  let response: Response | undefined;
  let html = "";
  let error: string | null = null;
  try {
    response = await fetch(normalizedWebsite, {
      redirect: "follow",
      signal: AbortSignal.timeout(timeoutMs),
      headers: {
        "User-Agent": "Mozilla/5.0 SweatReceipts outreach research",
        "Accept": "text/html,application/xhtml+xml",
      },
    });
    html = await response.text();
  } catch (err) {
    error = err instanceof Error && err.name === "TimeoutError"
      ? "timeout"
      : err instanceof Error
        ? err.message
        : "fetch failed";
  }

  const title = html ? firstMatch(html, [/<title[^>]*>([\s\S]*?)<\/title>/i]) : null;
  const description = html
    ? firstMatch(html, [
        /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i,
        /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i,
      ])
    : null;
  const homepageEvidence = extractHomepageEvidence(html, title, description);
  const pageText = html ? stripHtml(html) : "";
  const httpStatus = response?.status ?? null;

  return {
    raw_website: rawWebsite,
    normalized_website: normalizedWebsite,
    website_status: classifyStatus({ normalizedWebsite, error, httpStatus, html }),
    http_status: httpStatus,
    final_url: response?.url ?? null,
    page_title: title,
    meta_description: description,
    hero_text: homepageEvidence.hero_text,
    services_text: homepageEvidence.services_text,
    homepage_focus: homepageEvidence.homepage_focus,
    detected_signals: detectSignals(pageText),
    social_links: html ? extractLinks(html, SOCIAL_DOMAINS) : "[]",
    booking_links: html ? extractLinks(html, BOOKING_DOMAINS) : "[]",
    response_ms: Date.now() - started,
    error,
  };
}
