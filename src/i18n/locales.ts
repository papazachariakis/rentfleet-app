export const LOCALES = [
  { code: "en", label: "English" },
  { code: "el", label: "Ελληνικά" },
  { code: "de", label: "Deutsch" },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
  { code: "it", label: "Italiano" },
  { code: "pt", label: "Português" },
  { code: "nl", label: "Nederlands" },
  { code: "pl", label: "Polski" },
  { code: "cs", label: "Čeština" },
  { code: "sk", label: "Slovenčina" },
  { code: "hu", label: "Magyar" },
  { code: "ro", label: "Română" },
  { code: "bg", label: "Български" },
  { code: "hr", label: "Hrvatski" },
  { code: "sl", label: "Slovenščina" },
  { code: "sr", label: "Српски" },
  { code: "sq", label: "Shqip" },
  { code: "mk", label: "Македонски" },
  { code: "bs", label: "Bosanski" },
  { code: "fi", label: "Suomi" },
  { code: "sv", label: "Svenska" },
  { code: "da", label: "Dansk" },
  { code: "no", label: "Norsk" },
  { code: "is", label: "Íslenska" },
  { code: "et", label: "Eesti" },
  { code: "lv", label: "Latviešu" },
  { code: "lt", label: "Lietuvių" },
  { code: "ga", label: "Gaeilge" },
  { code: "mt", label: "Malti" },
  { code: "uk", label: "Українська" },
  { code: "be", label: "Беларуская" },
  { code: "ru", label: "Русский" },
  { code: "tr", label: "Türkçe" },
  { code: "ca", label: "Català" },
  { code: "he", label: "עברית", rtl: true },
] as const;

export type Locale = (typeof LOCALES)[number]["code"];

export const DEFAULT_LOCALE: Locale = "el";

export const LOCALE_COOKIE = "rf_locale";
/** Session lock — set when the visitor explicitly picks a language. */
export const LOCALE_LOCK_COOKIE = "rf_locale_lock";

const LOCALE_CODES = new Set<string>(LOCALES.map((l) => l.code));

export function isLocale(value: string): value is Locale {
  return LOCALE_CODES.has(value);
}

/** Map common regional tags to supported base locales. */
const ALIASES: Record<string, Locale> = {
  nb: "no",
  nn: "no",
  "pt-br": "pt",
  "pt-pt": "pt",
  "en-us": "en",
  "en-gb": "en",
  iw: "he",
  mo: "ro",
  sh: "sr",
};

function parseAcceptLanguage(header: string): { tag: string; q: number }[] {
  return header
    .split(",")
    .map((part) => {
      const [rawTag, ...params] = part.trim().split(";");
      let q = 1;
      for (const p of params) {
        const m = /^q\s*=\s*([\d.]+)/i.exec(p.trim());
        if (m) q = Number.parseFloat(m[1]);
      }
      return { tag: rawTag.trim().toLowerCase(), q };
    })
    .filter((e) => e.tag.length > 0 && Number.isFinite(e.q))
    .sort((a, b) => b.q - a.q);
}

function matchTag(tag: string): Locale | null {
  if (isLocale(tag)) return tag;
  const base = tag.split("-")[0];
  if (isLocale(base)) return base;
  if (ALIASES[tag]) return ALIASES[tag];
  if (base && ALIASES[base]) return ALIASES[base];
  return null;
}

/** Pick the best supported locale from an Accept-Language header, or null. */
export function negotiateLocale(
  acceptLanguage: string | null | undefined
): Locale | null {
  if (!acceptLanguage?.trim()) return null;
  for (const { tag } of parseAcceptLanguage(acceptLanguage)) {
    const locale = matchTag(tag);
    if (locale) return locale;
  }
  return null;
}

export function localeMeta(code: Locale) {
  return LOCALES.find((l) => l.code === code);
}

export function isRtl(code: Locale): boolean {
  const meta = localeMeta(code);
  return Boolean(meta && "rtl" in meta && meta.rtl);
}
