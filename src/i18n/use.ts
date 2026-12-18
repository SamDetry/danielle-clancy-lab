import { content, localeFromPath, type Locale } from './index';

/** Locale and text for the current page, derived from the URL. */
export function useLocale(url: URL) {
  const locale: Locale = localeFromPath(url.pathname);
  return { locale, t: content[locale] };
}
