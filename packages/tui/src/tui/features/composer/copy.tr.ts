import type { ComposerCopyKey } from './copy.en.js';

export const TR_COMPOSER_COPY: Record<ComposerCopyKey, string> = {
  imagePreviewLoading: 'Önizleme yükleniyor…',
  imagePreviewUnavailable: 'Önizleme kullanılamıyor · Ek gönderilmeye hazır',
  imagePreviewTextOnly: 'Bu terminal görsel önizlemeyi desteklemiyor',
  imagePreviewHint: 'Esc kapat · Enter gönder',
  pastedTextPreviewLines: '{count} satır',
  pastedTextPreviewHint: 'Metin dosyası olarak gönderilir · Backspace kaldır · Esc kapat',
  placeholder: 'MCode’dan ne yapmasını istersiniz?',
  draftSaveFailed: 'Taslak yedeği kaydedilemedi.',
  draftCleanupFailed: 'Taslak yedeği temizlenemedi.',
  draftMigrationFailed: 'Taslak yedeği bu oturuma taşınamadı.',
  draftRestoreFailed: 'Taslak yedeği okunamadı.',
  draftRecoveryUnavailable:
    'MCode’u kullanmaya devam edebilirsiniz. Yeniden başlattığınızda gönderilmemiş girdiler geri yüklenemeyebilir.',
  draftCleanupNextStep: 'Diskte eski bir taslak veya ek yedeği kalmış olabilir.',
};
