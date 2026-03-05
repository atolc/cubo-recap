// ═══════════════════════════════════════════════════════════════════════════
// 📦 TRANSLATIONS INDEX — Combina todas las traducciones
// ═══════════════════════════════════════════════════════════════════════════

import type { Locale } from "../i18n";
import { commonTranslations } from "./common";
import { recap1Translations } from "./recap-1-why-bitcoin";
import { recap2Translations } from "./recap-2-mempool-space";
import { recap3Translations } from "./recap-3-how-bitcoin";
import { recap4Translations } from "./recap-4-where-bitcoin";
import { recap5Translations } from "./recap-5-temporal-preference";
import { recap6Translations } from "./recap-6-protocolo-bitcoin";
import { recap7Translations } from "./recap-7-internet-infrastructure";
import { recap8Translations } from "./recap-8-lightning-protocol";

/**
 * Combina todas las traducciones en un solo objeto por locale
 * Esta función se ejecuta una sola vez al momento de la importación
 */
function mergeTranslations(): Record<Locale, Record<string, string>> {
  return {
    es: {
      ...commonTranslations.es,
      ...recap1Translations.es,
      ...recap2Translations.es,
      ...recap3Translations.es,
      ...recap4Translations.es,
      ...recap5Translations.es,
      ...recap6Translations.es,
      ...recap7Translations.es,
      ...recap8Translations.es,
    },
    en: {
      ...commonTranslations.en,
      ...recap1Translations.en,
      ...recap2Translations.en,
      ...recap3Translations.en,
      ...recap4Translations.en,
      ...recap5Translations.en,
      ...recap6Translations.en,
      ...recap7Translations.en,
      ...recap8Translations.en,
    },
  };
}

export const translations = mergeTranslations();
