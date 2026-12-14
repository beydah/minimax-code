import { describe, expect, it } from 'vitest';

import {
  NESTED_RUNTIME_DELETE_GUARD_ENV,
  NESTED_RUNTIME_DELETE_GUARD_ERROR_CODE,
  NestedRuntimeUnsupportedError,
  assertNestedRuntimeAllowed,
  nestedRuntimeGuardEnv,
} from '../../src/nested-runtime-guard.js';
import { stripRuntimeBoundaryKeysFrom } from '../../src/runtime-boundary-env.js';
import { formatProductTime } from '../../src/product-time.js';
import { EN_RUNTIME_TRANSLATIONS } from '../../src/runtime-i18n/en.js';
import { TR_RUNTIME_TRANSLATIONS } from '../../src/runtime-i18n/tr.js';
import { resolveRuntimeLocale, translateRuntimeText } from '../../src/runtime-i18n/index.js';

describe('nested Runtime guard marker', () => {
  it('is stripped by the runtime boundary before a managed spawn re-injects it', () => {
    const inherited: NodeJS.ProcessEnv = {
      [NESTED_RUNTIME_DELETE_GUARD_ENV]: 'forged',
      PATH: '/usr/bin',
    };

    expect(stripRuntimeBoundaryKeysFrom(inherited, 'agent-runtime')).toContain(
      NESTED_RUNTIME_DELETE_GUARD_ENV,
    );
    expect(inherited).toEqual({ PATH: '/usr/bin' });

    const injected = { ...inherited, ...nestedRuntimeGuardEnv() };
    expect(injected).toEqual({
      PATH: '/usr/bin',
      [NESTED_RUNTIME_DELETE_GUARD_ENV]: '1',
    });
  });
});

describe('assertNestedRuntimeAllowed', () => {
  it('refuses every nested Runtime under delete_guard with a stable error code', () => {
    let thrown: unknown;
    try {
      assertNestedRuntimeAllowed(nestedRuntimeGuardEnv(), 'en-US');
    } catch (error) {
      thrown = error;
    }

    expect(thrown).toBeInstanceOf(NestedRuntimeUnsupportedError);
    expect(thrown).toMatchObject({ code: NESTED_RUNTIME_DELETE_GUARD_ERROR_CODE });
    const message = (thrown as Error).message;
    expect(message).toContain('Deletion protection is enabled');
    expect(message).toContain('sandbox filesystem mode "delete_guard"');
    expect(message).toContain('outside the workspace');
    expect(message).toContain('unable to remove them');
    expect(message).toContain('stopped before it created any Runtime state');
    expect(message).toContain('terminal outside this agent session');
  });

  it('presents the guard reason in Chinese for a Chinese runtime locale', () => {
    expect(() => assertNestedRuntimeAllowed(nestedRuntimeGuardEnv(), 'zh-CN')).toThrow(
      /已开启删除防护.*delete_guard.*无法在其中嵌套启动 MiniMax Code/u,
    );
  });

  it('presents the guard reason in Turkish for a Turkish runtime locale', () => {
    expect(() => assertNestedRuntimeAllowed(nestedRuntimeGuardEnv(), 'tr-TR')).toThrow(
      /silme koruması etkin.*delete_guard.*MiniMax Code bu oturumun içinden başlatılamıyor/u,
    );
  });

  it('allows a direct terminal start without the trusted marker', () => {
    expect(() => assertNestedRuntimeAllowed({}, 'zh-CN')).not.toThrow();
    expect(() => assertNestedRuntimeAllowed({}, 'tr-TR')).not.toThrow();
    expect(() =>
      assertNestedRuntimeAllowed({ [NESTED_RUNTIME_DELETE_GUARD_ENV]: '  ' }, 'en-US'),
    ).not.toThrow();
    expect(() =>
      assertNestedRuntimeAllowed({ [NESTED_RUNTIME_DELETE_GUARD_ENV]: 'forged' }, 'en-US'),
    ).not.toThrow();
  });
});

describe('Turkish runtime-i18n and product-time localization', () => {
  it('maintains key and placeholder parity between English and Turkish runtime catalogs', () => {
    const enKeys = Object.keys(EN_RUNTIME_TRANSLATIONS).sort();
    const trKeys = Object.keys(TR_RUNTIME_TRANSLATIONS).sort();
    expect(trKeys).toEqual(enKeys);

    for (const key of enKeys as Array<keyof typeof EN_RUNTIME_TRANSLATIONS>) {
      const enPlaceholders = EN_RUNTIME_TRANSLATIONS[key].match(/\{[a-zA-Z0-9_]+\}/gu) ?? [];
      const trPlaceholders = TR_RUNTIME_TRANSLATIONS[key].match(/\{[a-zA-Z0-9_]+\}/gu) ?? [];
      expect(trPlaceholders.sort()).toEqual(enPlaceholders.sort());
    }

    expect(resolveRuntimeLocale('tr')).toBe('tr');
    expect(resolveRuntimeLocale('tr-TR')).toBe('tr');
    expect(resolveRuntimeLocale('tr_TR.UTF-8')).toBe('tr');
    expect(translateRuntimeText('tr-TR', 'plan.entry.title')).toBe('Plan Moduna Geç');
  });

  it('formats dates and relative timestamps in Turkish when locale is tr', () => {
    const nowMs = Date.UTC(2026, 11, 14, 15, 30, 0);
    expect(
      formatProductTime(nowMs - 30_000, { preset: 'community-relative', nowMs, locale: 'tr-TR', timeZone: 'UTC' }),
    ).toBe('Şimdi');
    expect(
      formatProductTime(nowMs - 5 * 60_000, { preset: 'community-relative', nowMs, locale: 'tr-TR', timeZone: 'UTC' }),
    ).toBe('5dk');
    expect(
      formatProductTime(nowMs - 2 * 3_600_000, { preset: 'task-relative', nowMs, locale: 'tr_TR.UTF-8', timeZone: 'UTC' }),
    ).toBe('2 sa önce');
    expect(
      formatProductTime(nowMs - 24 * 3_600_000, { preset: 'bunny-message-divider', nowMs, locale: 'tr', timeZone: 'UTC' }),
    ).toBe('Dün 15:30');
    expect(
      formatProductTime(nowMs, { preset: 'subscription-date', nowMs, locale: 'tr-TR', timeZone: 'UTC' }),
    ).toBe('14 Aralık 2026');
    expect(
      formatProductTime(nowMs, { preset: 'audit-date', nowMs, locale: 'tr-TR', timeZone: 'UTC' }),
    ).toBe('14.12.2026');
  });
});
