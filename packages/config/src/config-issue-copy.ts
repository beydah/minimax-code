import type { ConfigIssue } from './config.js';

export type ConfigIssueLanguage = 'zh' | 'en' | 'tr';

/** A whole-file fallback that failed closed also limits plugins; say so. */
function withPluginsNote(issue: ConfigIssue, language: ConfigIssueLanguage, line: string): string {
  if (!issue.failClosed) return line;
  if (language === 'zh') {
    return `${line}；插件禁用名单读不出来，本次只加载官方插件`;
  }
  if (language === 'tr') {
    return `${line}; eklenti engelleme listesi okunamadığı için bu kez yalnızca resmi eklentiler yüklenir`;
  }
  return `${line}; the plugin deny-list could not be read, so only official plugins load this time`;
}

function describeFailClosed(issue: ConfigIssue, language: ConfigIssueLanguage): string {
  switch (issue.section) {
    case 'plugins':
      if (language === 'zh') {
        return `plugins 无法读取，本次只加载官方插件（能读出的禁用名单仍然生效）：${issue.message}`;
      }
      if (language === 'tr') {
        return `plugins okunamadı, bu kez yalnızca resmi eklentiler yüklendi (okunabilen yasaklı adlar geçerliliğini korur): ${issue.message}`;
      }
      return `plugins could not be read, so only official plugins are loaded this time (readable forbidden names still apply): ${issue.message}`;
    case 'skillEvolve':
      if (language === 'zh') {
        return `skillEvolve 配置有误，本次已关闭：${issue.message}`;
      }
      if (language === 'tr') {
        return `skillEvolve geçersiz olduğundan bu kez devre dışı bırakıldı: ${issue.message}`;
      }
      return `skillEvolve is invalid and is off this time: ${issue.message}`;
    default:
      if (language === 'zh') {
        return `${issue.section ?? '部分配置'} 配置有误，本次已停用：${issue.message}`;
      }
      if (language === 'tr') {
        return `${issue.section ?? 'Bir ayar'} geçersiz olduğundan bu kez devre dışı bırakıldı: ${issue.message}`;
      }
      return `${issue.section ?? 'A setting'} is invalid and is off this time: ${issue.message}`;
  }
}

/**
 * One user-facing line for a config.yaml problem. Desktop and the TUI share this
 * wording so both hosts tell the user the same thing; each adds its own framing.
 */
export function describeConfigIssue(issue: ConfigIssue, language: ConfigIssueLanguage): string {
  const zh = language === 'zh';
  const tr = language === 'tr';
  switch (issue.kind) {
    case 'invalid_section':
      // Only what config resolution reported as applied: never claim a
      // stricter fallback by section name alone.
      if (issue.failClosed) return describeFailClosed(issue, language);
      if (zh) return `${issue.section ?? '部分配置'} 已改用默认值：${issue.message}`;
      if (tr) return `${issue.section ?? 'Bir ayar'} varsayılan değerine sıfırlandı: ${issue.message}`;
      return `${issue.section ?? 'A setting'} was reset to its default: ${issue.message}`;
    case 'invalid_yaml': {
      const where = issue.line
        ? zh
          ? `（第 ${issue.line} 行）`
          : tr
            ? ` (${issue.line}. satır)`
            : ` (line ${issue.line})`
        : '';
      return withPluginsNote(
        issue,
        language,
        zh
          ? `文件不是合法的 YAML${where}，全部配置已改用默认值`
          : tr
            ? `Dosya geçerli bir YAML değil${where}; tüm ayarlar varsayılan değerleri kullanıyor`
            : `The file is not valid YAML${where}; all settings use defaults`,
      );
    }
    case 'invalid_root':
      return withPluginsNote(
        issue,
        language,
        zh
          ? '文件顶层不是键值映射，全部配置已改用默认值'
          : tr
            ? 'Dosyanın üst düzeyi bir anahtar-değer eşlemesi değil; tüm ayarlar varsayılan değerleri kullanıyor'
            : 'The file is not a key-value mapping; all settings use defaults',
      );
    case 'unreadable':
      return withPluginsNote(
        issue,
        language,
        zh
          ? `无法读取文件${issue.code ? `（${issue.code}）` : ''}，全部配置已改用默认值`
          : tr
            ? `Dosya okunamadı${issue.code ? ` (${issue.code})` : ''}; tüm ayarlar varsayılan değerleri kullanıyor`
            : `The file could not be read${issue.code ? ` (${issue.code})` : ''}; all settings use defaults`,
      );
    case 'missing':
      if (issue.fileInUse) {
        if (zh) {
          return '文件曾被删除，当前使用的是之后重新写入的配置；删除前的其他设置（如自定义模型、默认模型）可能需要重新配置';
        }
        if (tr) {
          return 'Dosya daha önce silindi ve sonrasında yazılan dosya kullanılıyor; özel modeller gibi önceki ayarların yeniden yapılandırılması gerekebilir';
        }
        return 'The file was deleted and the one written afterwards is in use; other settings it held before, such as custom models, may need to be set up again';
      }
      if (zh) {
        return '文件曾被删除，其中的设置（如自定义模型、默认模型）已丢失，需要重新配置';
      }
      if (tr) {
        return 'Dosya silindi; özel modeller gibi içerdiği ayarlar kayboldu ve yeniden yapılandırılması gerekiyor';
      }
      return 'The file was deleted; the settings it held, such as custom models, are lost and need to be set up again';
    case 'empty':
      if (zh) return '文件内容为空，全部配置已改用默认值';
      if (tr) return 'Dosya boş; tüm ayarlar varsayılan değerleri kullanıyor';
      return 'The file is empty; all settings use defaults';
  }
}

/** The one place that lists which kinds mean config.yaml's settings were lost. */
const LOST_SETTINGS_KINDS = ['missing', 'empty'] as const;
type LostSettingsKind = (typeof LOST_SETTINGS_KINDS)[number];

function isLostSettingsIssue(
  issue: ConfigIssue,
): issue is ConfigIssue & { kind: LostSettingsKind } {
  return (LOST_SETTINGS_KINDS as readonly string[]).includes(issue.kind);
}

/** The lost-settings issues a host acknowledges once it has shown them. */
export function configIssuesLostKinds(
  issues: readonly ConfigIssue[],
): Partial<Record<LostSettingsKind, true>> {
  const kinds: Partial<Record<LostSettingsKind, true>> = {};
  for (const issue of issues) if (isLostSettingsIssue(issue)) kinds[issue.kind] = true;
  return kinds;
}

/**
 * Whether config.yaml's content is gone and defaults are in use. A lost file
 * whose replacement is in use (`fileInUse`) is the one exception.
 */
export function configIssuesLostFile(issues: readonly ConfigIssue[]): boolean {
  return issues.some((issue) => isLostSettingsIssue(issue) && !issue.fileInUse);
}

/**
 * The full notice both hosts show: Desktop puts it in a dialog, the TUI in a
 * transcript warning. Only the bullet and layout differ between them.
 */
export function describeConfigNotice(
  issues: readonly ConfigIssue[],
  language: ConfigIssueLanguage,
  configPath: string,
): { title: string; summary: string; lines: string[]; footer: string } {
  const zh = language === 'zh';
  const tr = language === 'tr';
  const lost = configIssuesLostFile(issues);
  const replaced = !lost && configIssuesLostKinds(issues).missing === true;
  return {
    title: zh ? '配置文件有误' : tr ? 'Yapılandırma sorunu' : 'Configuration problem',
    summary: replaced
      ? zh
        ? 'config.yaml 曾被删除，MiniMax Code 正在使用之后重新写入的配置。'
        : tr
          ? 'config.yaml daha önce silindi; MiniMax Code sonrasında yazılan dosyayı kullanıyor.'
          : 'config.yaml was deleted earlier; MiniMax Code uses the file written afterwards.'
      : lost
        ? zh
          ? 'config.yaml 中的配置已丢失，MiniMax Code 已改用默认值启动。'
          : tr
            ? 'config.yaml içindeki ayarlar kayboldu. MiniMax Code varsayılan değerlerle başlatıldı.'
            : 'Settings in config.yaml were lost. MiniMax Code started with defaults.'
        : zh
          ? 'config.yaml 中有配置无法使用，MiniMax Code 已对这些配置改用默认值启动（原文件未被修改）。'
          : tr
            ? 'config.yaml içindeki bazı ayarlar kullanılamadı. MiniMax Code bunlar için varsayılan değerlerle başlatıldı (dosya değiştirilmedi).'
            : 'Some settings in config.yaml could not be used. MiniMax Code started with defaults for them (the file was not changed).',
    lines: issues.map((issue) => describeConfigIssue(issue, language)),
    footer:
      lost || replaced
        ? zh
          ? `可以在 ${configPath} 或设置中重新配置。`
          : tr
            ? `Bunları ${configPath} dosyasından veya Ayarlar bölümünden yeniden yapılandırın.`
            : `Set them up again in ${configPath} or in Settings.`
        : zh
          ? `修正 ${configPath} 并保存后重启即可生效。`
          : tr
            ? `${configPath} dosyasını düzeltip kaydedin ve uygulamak için yeniden başlatın.`
            : `Fix ${configPath}, save it, and restart to apply it.`,
  };
}
