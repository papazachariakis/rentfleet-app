"use client";

import {
  LOCALES,
  LOCALE_COOKIE,
  LOCALE_LOCK_COOKIE,
  type Locale,
} from "@/i18n/locales";

const PRIORITY = [
  "en",
  "el",
  "he",
  "de",
  "fr",
  "it",
  "es",
  "nl",
  "pl",
  "ru",
  "tr",
] as const;

function setLocaleCookies(locale: Locale) {
  const maxAge = 60 * 60 * 24 * 365;
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${maxAge}; samesite=lax`;
  document.cookie = `${LOCALE_LOCK_COOKIE}=1; path=/; max-age=${maxAge}; samesite=lax`;
}

function goLocale(locale: Locale) {
  setLocaleCookies(locale);
  const url = new URL(window.location.href);
  url.searchParams.set("lang", locale);
  window.location.assign(url.toString());
}

function orderedLocales() {
  const priority = PRIORITY.map((code) =>
    LOCALES.find((l) => l.code === code)
  ).filter((l): l is (typeof LOCALES)[number] => Boolean(l));
  const rest = LOCALES.filter(
    (l) => !(PRIORITY as readonly string[]).includes(l.code)
  );
  return [...priority, ...rest];
}

export function LanguageSwitcher({
  locale,
  compact = false,
}: {
  locale: Locale;
  compact?: boolean;
}) {
  const locales = orderedLocales();
  const priorityCount = PRIORITY.length;

  return (
    <label className="inline-flex items-center">
      <span className="sr-only">Language</span>
      <select
        aria-label="Language"
        value={locale}
        onChange={(e) => goLocale(e.target.value as Locale)}
        className={`cursor-pointer rounded-full border border-border bg-white font-medium text-ink outline-none transition hover:border-ink/30 ${
          compact
            ? "max-w-[8.5rem] px-2.5 py-1.5 text-xs sm:max-w-[10rem] sm:text-sm"
            : "max-w-[11rem] px-3 py-2 text-sm"
        }`}
      >
        {locales.slice(0, priorityCount).map((l) => (
          <option key={l.code} value={l.code}>
            {l.code.toUpperCase()} · {l.label}
          </option>
        ))}
        <option disabled>────────</option>
        {locales.slice(priorityCount).map((l) => (
          <option key={l.code} value={l.code}>
            {l.code.toUpperCase()} · {l.label}
          </option>
        ))}
      </select>
    </label>
  );
}
