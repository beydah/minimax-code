import { resolveRuntimeLocale } from '@mavis/shared/runtime-i18n';

import {
  SESSION_HISTORY_COPY,
  SESSION_MUTATION_COPY,
  type SessionHistoryCopyKey,
  type SessionMutationCopyKey,
} from './copy.en.js';
import { TR_SESSION_HISTORY_COPY, TR_SESSION_MUTATION_COPY } from './copy.tr.js';
import { ZH_HANS_SESSION_HISTORY_COPY, ZH_HANS_SESSION_MUTATION_COPY } from './copy.zh-Hans.js';

export type { SessionHistoryCopyKey } from './copy.en.js';

export function sessionMutationLocale(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().locale;
  } catch {
    return 'en';
  }
}

export function sessionHistoryText(
  key: SessionHistoryCopyKey,
  locale = sessionMutationLocale(),
): string {
  return { en: SESSION_HISTORY_COPY, tr: TR_SESSION_HISTORY_COPY, 'zh-Hans': ZH_HANS_SESSION_HISTORY_COPY }[
    resolveRuntimeLocale(locale)
  ][key];
}

export function sessionMutationText(
  key: SessionMutationCopyKey,
  locale = sessionMutationLocale(),
): string {
  return {
    en: SESSION_MUTATION_COPY,
    tr: TR_SESSION_MUTATION_COPY,
    'zh-Hans': ZH_HANS_SESSION_MUTATION_COPY,
  }[resolveRuntimeLocale(locale)][key];
}

export function sessionMutationTemplate(
  key: SessionMutationCopyKey,
  values: Readonly<Record<string, string | number>>,
  locale = sessionMutationLocale(),
): string {
  return Object.entries(values).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
    sessionMutationText(key, locale),
  );
}
