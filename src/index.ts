import { locales } from './locales';
import { Locale } from './types';

/**
 * Retrieves a localized message from the specified locale and path.
 * @param locale - The locale to retrieve the message from.
 * @param path - The path to the desired message, separated by dots.
 * @returns The localized message.
 * @throws Error if the message path is not found.
 */
export function getLocale(locale: Locale, path: string): string {
  const keys = path.split('.');
  let result: any = locales[locale];

  for (const key of keys) {
    if (result[key] !== undefined) {
      result = result[key];
    } else {
      throw new Error(`Message path not found: ${path}`);
    }
  }

  return result;
}