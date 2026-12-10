import { resolveRuntimeLocale } from '@mavis/shared/runtime-i18n';
import type { TuiStatusLineItem } from '../../shell/status-line-items.js';

const en = {
  title: 'Status Line',
  search: 'Search',
  preview: 'Preview',
  defaults: 'Defaults',
  unavailable: 'No current data; hidden until available.',
  empty: 'Status line hidden',
  noMatches: 'No matching items',
  saving: 'Saving…',
  failed: 'Could not save. Check config.yaml syntax and permissions; previous settings kept.',
  locked: 'build-mode is startup-only. Edit config.yaml and restart to change it.',
  help: 'Space toggle · ←/→ reorder · Enter save · Esc cancel',
  compactHelp: 'Space · ←→ · Enter · Esc',
  reset: 'Ctrl+R restores defaults; type to search',
  filtered: 'Clear search before reordering',
  custom: 'Uses the saved command. Starts only after saving; preview never runs it.',
  close: 'Enter / Esc close',
} as const;
const zh: Record<keyof typeof en, string> = {
  title: '状态栏',
  search: '搜索',
  preview: '预览',
  defaults: '默认配置',
  unavailable: '当前无数据，有数据时才显示。',
  empty: '状态栏已隐藏',
  noMatches: '没有匹配项',
  saving: '正在保存…',
  failed: '保存失败，请检查 config.yaml 语法和权限；原设置已保留。',
  locked: 'build-mode 仅在启动时生效，请修改 config.yaml 后重启。',
  help: 'Space 勾选 · ←/→ 排序 · Enter 保存 · Esc 取消',
  compactHelp: 'Space · ←→ · Enter · Esc',
  reset: 'Ctrl+R 恢复默认；输入文字搜索',
  filtered: '清空搜索后才能排序',
  custom: '使用已配置的命令，保存后才启动；预览不会执行命令。',
  close: 'Enter / Esc 关闭',
};

const tr: Record<keyof typeof en, string> = {
  title: 'Durum Çubuğu',
  search: 'Ara',
  preview: 'Önizleme',
  defaults: 'Varsayılanlar',
  unavailable: 'Şu anda veri yok. Veri geldiğinde gösterilecek.',
  empty: 'Durum çubuğu gizli',
  noMatches: 'Eşleşen öğe yok',
  saving: 'Kaydediliyor…',
  failed: 'Kaydedilemedi. config.yaml sözdizimini ve izinlerini kontrol edin. Önceki ayarlar korundu.',
  locked: 'build-mode yalnızca başlangıçta okunur. Değiştirmek için config.yaml dosyasını düzenleyip yeniden başlatın.',
  help: 'Boşluk seçimi değiştir · ←/→ sırala · Enter kaydet · Esc iptal',
  compactHelp: 'Boşluk · ←→ · Enter · Esc',
  reset: 'Ctrl+R varsayılanları geri yükler · Aramak için yazın',
  filtered: 'Sıralamadan önce aramayı temizleyin',
  custom: 'Kaydedilen komutu kullanır. Komut kayıttan sonra başlatılır ve önizleme sırasında çalıştırılmaz.',
  close: 'Enter / Esc kapat',
};

const descriptions: Record<Exclude<TuiStatusLineItem, 'build-mode'>, readonly [string, string]> = {
  'current-dir': ['Current working directory', '当前工作目录'],
  'session-title': ['Current session title', '当前会话标题'],
  'git-branch': ['Current Git branch', '当前 Git 分支'],
  'review-link': [
    'Current branch PR / MR link, shipped with the merge request panel (internal only for now)',
    '当前分支的 PR / MR 链接，随合并请求面板提供，目前仅内部可用',
  ],
  'plan-mode': ['Plan mode', '计划模式'],
  'approval-mode': ['Current permission mode', '当前权限模式'],
  'model-with-reasoning': ['Model and reasoning', '模型和推理配置'],
  model: ['Model name', '模型名称'],
  'context-window': ['Context window capacity', '上下文总容量'],
  subagent: ['Subagent identity', '子 Agent 身份'],
  'token-quota': ['Account token quota', '账户额度'],
  'cache-read-ratio': ['Session cache read ratio', '会话缓存读取比例'],
  'context-remaining': ['Remaining context window', '剩余上下文窗口'],
  'context-meter': ['Remaining context gauge', '剩余上下文刻度条'],
  'custom-command': ['Configured custom command output', '已配置的自定义命令输出'],
};

const turkishDescriptions: Record<Exclude<TuiStatusLineItem, 'build-mode'>, string> = {
  'current-dir': 'Geçerli çalışma dizini',
  'session-title': 'Geçerli oturum başlığı',
  'git-branch': 'Geçerli Git dalı',
  'review-link': 'Geçerli dalın PR / MR bağlantısı (şimdilik yalnızca dahili kullanım)',
  'plan-mode': 'Plan modu',
  'approval-mode': 'Geçerli izin modu',
  'model-with-reasoning': 'Model ve akıl yürütme ayarı',
  model: 'Model adı',
  'context-window': 'Bağlam penceresi kapasitesi',
  subagent: 'Alt ajan kimliği',
  'token-quota': 'Hesabın token kotası',
  'cache-read-ratio': 'Oturumun önbellekten okuma oranı',
  'context-remaining': 'Kalan bağlam kapasitesi',
  'context-meter': 'Kalan bağlam göstergesi',
  'custom-command': 'Yapılandırılmış özel komutun çıktısı',
};

export function statusLineText(key: keyof typeof en, locale?: string): string {
  const language = resolveRuntimeLocale(locale ?? Intl.DateTimeFormat().resolvedOptions().locale);
  return { en, tr, 'zh-Hans': zh }[language][key];
}

export function statusLineItemDescription(
  item: Exclude<TuiStatusLineItem, 'build-mode'>,
  locale?: string,
): string {
  const language = resolveRuntimeLocale(locale ?? Intl.DateTimeFormat().resolvedOptions().locale);
  if (language === 'tr') return turkishDescriptions[item];
  return descriptions[item][language === 'zh-Hans' ? 1 : 0];
}
