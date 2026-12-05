import { cookies, headers } from "next/headers";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  LOCALE_LOCK_COOKIE,
  isLocale,
  negotiateLocale,
  type Locale,
} from "./locales";

/**
 * Resolve UI locale for this request.
 * Priority: explicit ?lang= → locked cookie → device Accept-Language → cookie → default.
 */
export async function getRequestLocale(
  queryLang?: string | null
): Promise<Locale> {
  if (queryLang && isLocale(queryLang.toLowerCase())) {
    return queryLang.toLowerCase() as Locale;
  }

  const h = await headers();
  const jar = await cookies();

  const locked = jar.get(LOCALE_LOCK_COOKIE)?.value === "1";
  const fromCookie = jar.get(LOCALE_COOKIE)?.value;
  if (locked && fromCookie && isLocale(fromCookie)) {
    return fromCookie;
  }

  const fromHeader = negotiateLocale(h.get("accept-language"));
  if (fromHeader) return fromHeader;

  if (fromCookie && isLocale(fromCookie)) return fromCookie;

  return DEFAULT_LOCALE;
}
