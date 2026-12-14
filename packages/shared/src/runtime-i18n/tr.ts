import type { RuntimeTranslations } from './en.js';

export const TR_RUNTIME_TRANSLATIONS: RuntimeTranslations = {
  'plan.entry.title': 'Plan Moduna Geç',
  'plan.entry.question': 'Bu görev için Plan Moduna geçilsin mi?',
  'plan.entry.confirm.label': 'Onayla',
  'plan.entry.confirm.description': 'Uygulamaya başlamadan önce inceleme yapın ve bir plan hazırlayın.',
  'plan.entry.decline.label': 'Reddet',
  'plan.entry.decline.description': 'Plan Moduna geçmeden devam edin.',
  'plan.implementation.display': 'Bu planı uygula',
  'questionnaire.noAnswer': 'Yanıt yok',
  'questionnaire.others': 'Diğer',
  'nestedRuntime.deleteGuard':
    'Bu ajan oturumunda silme koruması etkin (korumalı alan dosya sistemi modu "delete_guard"). MiniMax Code bu oturumun içinden başlatılamıyor. İç içe çalışan ortam, çalışma alanı dışında oluşturduğu kilit ve sahiplik dosyalarını silemez. Kalan kilitler sonraki başlatmaları engelleyebilir. Bu başlatma işlemi, çalışma ortamına ait herhangi bir durum oluşturmadan durduruldu. MiniMax Code’u bu ajan oturumunun dışındaki bir terminalden çalıştırın.',
  'update.versionedInstalled':
    'MCode {version} yüklendi. Yeni MCode oturumları bu sürümü kullanacak. Açık oturumlar çalışmaya devam edebilir.',
};
