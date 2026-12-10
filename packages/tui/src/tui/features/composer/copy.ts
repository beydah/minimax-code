import { resolveRuntimeLocale } from '@mavis/shared/runtime-i18n';

import { COMPOSER_COPY, type ComposerCopyKey } from './copy.en.js';
import { TR_COMPOSER_COPY } from './copy.tr.js';
import { ZH_HANS_COMPOSER_COPY } from './copy.zh-Hans.js';

function resolveComposerLocale(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().locale;
  } catch {
    return 'en';
  }
}

export function composerText(key: ComposerCopyKey, locale = resolveComposerLocale()): string {
  return { en: COMPOSER_COPY, tr: TR_COMPOSER_COPY, 'zh-Hans': ZH_HANS_COMPOSER_COPY }[
    resolveRuntimeLocale(locale)
  ][key];
}
