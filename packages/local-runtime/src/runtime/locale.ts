import { getRuntimeLocaleLanguage } from '@mavis/shared/runtime-i18n';

/** Electron locale first; system locale fallback for CLI/headless hosts. */
export function resolveLocalRuntimeLocale(): string {
  const electronLocale = process.env.MAVIS_ELECTRON_LOCALE?.trim();
  if (electronLocale) {
    const lang = getRuntimeLocaleLanguage(electronLocale);
    if (lang === 'en' || lang === 'zh' || lang === 'tr') return electronLocale;
  }
  const intlLocale = Intl.DateTimeFormat().resolvedOptions().locale;
  if (intlLocale) return intlLocale;
  const lang = process.env.LANG?.split('.')[0]?.replace('_', '-');
  return lang || 'en';
}
