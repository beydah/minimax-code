import type { SessionHistoryCopyKey, SessionMutationCopyKey } from './copy.en.js';

export const TR_SESSION_HISTORY_COPY: Record<SessionHistoryCopyKey, string> = {
  title: 'Geçmiş',
  helper: 'Önceki istemleri arayın, etkilerini inceleyin ve güvenli bir işlem seçin.',
  loading: 'Oturum geçmişi yükleniyor…',
  loadingHint: 'Esc iptal',
  loadErrorHint: 'Enter yeniden dene · Esc kapat',
  compactHint: '↑↓ · Enter · Esc',
  search: 'Ara',
  noResults: 'Eşleşen geçmiş kaydı yok.',
  forkAvailable: 'Çatallanabilir',
  forkUnavailable: 'Asistan yanıtı tamamlanana kadar oturum çatallanamaz.',
  preparingFork: 'Çatallama ayrıntıları kontrol ediliyor…',
  preparingEdit: 'Düzenlemenin etkisi yükleniyor…',
  preparingRewind: 'Geri almanın etkisi yükleniyor…',
  preparingTarget: 'Seçilen mesaj yükleniyor…',
  hint: '↑↓ gezin · Enter işlemler · Esc kapat',
  filterHint: '↑↓ gezin · Enter işlemler · Esc aramayı temizle',
  incomplete: 'Yanıt tamamlanmadı',
  actions: 'Geçmiş işlemini seçin',
  actionsHint: '↑↓ seç · Enter devam · Esc geri',
  mutationUnavailable: 'Oturum geçmişini değiştirmeden önce devam eden yanıtı durdurun.',
  fork: 'Buradan çatalla',
  forkDescription: 'Bu oturumu ve dosyalarını olduğu gibi bırakarak bir alt oturum oluşturur.',
  edit: 'Bu girdiyi düzenle',
  editDescription: 'Bu istemi değiştirir ve bu noktadan itibaren yanıtı yeniden oluşturur.',
  rewindConversation: 'Konuşmayı geri al',
  rewindConversationDescription:
    'Sonraki mesajları kaldırır ve çalışma alanı dosyalarını olduğu gibi bırakır.',
  rewindFiles: 'Konuşmayı ve dosyaları geri al',
  rewindFilesDescription:
    'Sonraki mesajları kaldırır ve geri alınabilen dosya değişikliklerini geri yükler.',
  running: 'Geçerli yanıt tamamlanana kadar geçmiş salt okunur.',
  noSession: 'Geçmişi incelemek için bir oturum başlatın veya sürdürün.',
  editPreviewHeading: 'Düzenleme önizlemesi',
  commandDescription:
    'Önceki istemleri inceleyin ve çatallama, düzenleme veya geri alma işlemini seçin',
  commandUnavailable: 'Geçmişi incelemek için bir oturum başlatın veya sürdürün.',
};

export const TR_SESSION_MUTATION_COPY: Record<SessionMutationCopyKey, string> = {
  'sessionMutation.history.fork.title': 'Önceki bir mesajdan çatalla',
  'sessionMutation.history.fork.helper': 'Oturumu çatallamak istediğiniz kullanıcı mesajını seçin.',
  'sessionMutation.history.rewind.title': 'Önceki bir mesaja dön',
  'sessionMutation.history.rewind.helper':
    'Dönmek istediğiniz kullanıcı mesajını seçin. Dosyalar bir sonraki adımda seçeceğiniz kapsama göre geri alınır.',
  'sessionMutation.history.edit.title': 'Önceki bir mesajı düzenle',
  'sessionMutation.history.edit.helper':
    'Değiştirmek istediğiniz kullanıcı mesajını seçin. Sonraki konuşma ve dosya değişiklikleri kaldırılır.',
  'sessionMutation.history.empty':
    'Henüz kullanıcı mesajı yok. Düzenlemek, geri almak veya çatallamak için bir mesaj gönderin.',
  'sessionMutation.history.fork.hint': '↑↓ seç · Enter çatalla · Esc iptal',
  'sessionMutation.history.rewind.hint': '↑↓ seç · Enter geri al · Esc iptal',
  'sessionMutation.history.edit.hint': '↑↓ seç · Enter düzenle · Esc iptal',
  'sessionMutation.history.incomplete.one': '1 tamamlanmamış mesaj gizlendi',
  'sessionMutation.history.incomplete.many': '{count} tamamlanmamış mesaj gizlendi',
  'sessionMutation.scope.title': 'Geri alma kapsamını seçin',
  'sessionMutation.scope.helper': 'Geri alma işleminin bu oturumu nasıl etkileyeceğini seçin.',
  'sessionMutation.scope.conversation.label': 'Yalnızca konuşma',
  'sessionMutation.scope.conversation.description':
    'Hedef mesajdan sonraki mesajları ve araç sonuçlarını kaldırır. Dosyalar olduğu gibi kalır.',
  'sessionMutation.scope.both.label': 'Konuşma ve dosyalar',
  'sessionMutation.scope.both.description':
    'Hedef mesajdan sonraki mesajları kaldırır ve o adımdan sonraki dosya değişikliklerini geri alır.',
  'sessionMutation.scope.hint': '↑↓ seç · Enter onayla · Esc iptal',
  'sessionMutation.preview.heading': 'Geri alma önizlemesi',
  'sessionMutation.preview.editHeading': 'Düzenleme önizlemesi',
  'sessionMutation.preview.empty': 'Bu adım için bekleyen dosya değişikliği yok.',
  'sessionMutation.preview.noSafe': 'Geri alınacak fark yok. Tüm dosyalar güncel veya atlandı.',
  'sessionMutation.preview.ready': 'Geri almaya hazır',
  'sessionMutation.preview.skipped': 'Atlananlar',
  'sessionMutation.preview.close': 'Esc kapat',
  'sessionMutation.preview.editHint': 'Enter bu mesajı düzenle · Esc geri',
  'sessionMutation.preview.rewindHint': 'Enter geri alma kapsamını seç · Esc iptal',
  'sessionMutation.preview.confirmRewindHint': 'Enter geri al · Esc geri',
  'sessionMutation.preview.scrollHint': '↑↓/PgUp/PgDn kaydır',
  'sessionMutation.preview.loading': 'Oturum geri alınıyor…',
  'sessionMutation.preview.summary': '{ready} hazır · {skipped} atlandı · {turns}',
  'sessionMutation.preview.summaryEmpty': '{turns} · dosya değişikliği yok',
  'sessionMutation.format.unknownTime': 'zaman bilinmiyor',
  'sessionMutation.format.noPrompt': '(istem metni yok)',
  'sessionMutation.format.assistantReplied': 'asistan yanıtladı',
  'sessionMutation.format.files.one': '{count} dosya',
  'sessionMutation.format.files.many': '{count} dosya',
  'sessionMutation.format.affected.one': '{count} adım etkilendi',
  'sessionMutation.format.affected.many': '{count} adım etkilendi',
  'sessionMutation.format.turn.one': '{count} adım',
  'sessionMutation.format.turn.many': '{count} adım',
  'sessionMutation.format.action.modified': 'değiştirildi',
  'sessionMutation.format.action.created': 'oluşturuldu',
  'sessionMutation.format.action.deleted': 'silindi',
  'sessionMutation.format.action.unknown': 'bilinmiyor',
  'sessionMutation.outcome.boundaryUnavailable': 'Konuşmanın bu noktasına artık erişilemiyor.',
  'sessionMutation.outcome.noSafeFiles':
    'Bu noktada güvenle geri alınabilecek dosya değişikliği yok.',
  'sessionMutation.outcome.conversationSuccess':
    'Geri alınan: {turns} · Çalışma alanı dosyaları korundu',
  'sessionMutation.outcome.filesSuccess': 'Geri alınan: {turns} · Geri yüklenen: {files}',
  'sessionMutation.error.conflict': 'Bu işlem zaten gönderilmiş veya geçerliliğini yitirmiş.',
  'sessionMutation.error.busy': 'Devam eden yanıtı durdurup tekrar deneyin.',
  'sessionMutation.error.retry':
    'Bu oturum geri alınamadı. Yeniden denemek için Enter, iptal etmek için Esc tuşuna basın.',
  'sessionMutation.error.retrySameOperation':
    'Geri alma başarısız oldu. Aynı işlem kimliğiyle yeniden denemek için Enter tuşuna basın.',
  'sessionMutation.error.loadHistory': 'Önceki mesajlar yüklenemedi.',
  'sessionMutation.error.retryFork': '/fork komutunu yeniden çalıştırın.',
  'sessionMutation.error.retryRewind': '/rewind komutunu yeniden çalıştırın.',
  'sessionMutation.error.retryEdit': '/edit komutunu yeniden çalıştırın.',
  'sessionMutation.error.loadPreview': 'Geri alma önizlemesi yüklenemedi.',
  'sessionMutation.error.loadForkOptions': 'Çatallama seçenekleri yüklenemedi.',
  'sessionMutation.error.chooseAgain': 'Yeniden bir mesaj seçin veya Esc ile iptal edin.',
  'sessionMutation.error.sessionUnchanged': 'Oturum olduğu gibi kaldı.',
  'sessionMutation.error.sourceUnchanged': 'Kaynak oturum olduğu gibi kaldı.',
  'sessionMutation.error.forkRequest': 'Bu oturum çatallanamadı.',
  'sessionMutation.error.forkRetry':
    'Yeniden denemek için Enter, iptal etmek için Esc tuşuna basın.',
  'sessionMutation.error.forkRetrySameOperation':
    'Çatallama başarısız oldu. Aynı işlem kimliğiyle yeniden denemek için Enter tuşuna basın.',
  'sessionMutation.error.activateFork': 'Çatallanan oturuma geçilemedi.',
  'sessionMutation.error.openForkManually': '/sessions üzerinden elle açın: {sessionId}.',
  'sessionMutation.error.refresh':
    'Geri alma tamamlandı ancak oturum görünümü yenilenemedi. Durumu doğrulamak için oturumu yeniden açın.',
  'sessionMutation.error.editRefresh':
    'Mesaj düzenlendi ancak oturum görünümü yenilenemedi. Durumu doğrulamak için oturumu yeniden açın.',
  'sessionMutation.error.pendingInteraction': 'Önce bekleyen ajan etkileşimini tamamlayın.',
  'sessionMutation.error.exitPlan': 'Bu oturumu geri almadan önce Plan Modundan çıkın.',
  'sessionMutation.error.openParent': 'Geri almadan önce üst oturumu açın.',
  'sessionMutation.error.editExitPlan': 'Oturum geçmişini düzenlemeden önce Plan Modundan çıkın.',
  'sessionMutation.error.editOpenParent': 'Geçmişi düzenlemeden önce üst oturumu açın.',
  'sessionMutation.error.editRequest': 'Bu mesaj düzenlenemedi.',
  'sessionMutation.error.editNeedsNewOperation':
    'Kaydedilen düzenleme işlemine devam edilemiyor. Yeni bir işlem kimliğiyle tekrar gönderin.',
  'sessionMutation.error.editNeedsResubmit':
    'Geçmiş geri alındı ancak düzenlenen istem gönderilmedi. Taslak korundu. Yeni mesaj olarak göndermek için Enter tuşuna basın.',
  'sessionMutation.error.editSubmitAfterRewind':
    'Geçmiş geri alındı ancak düzenlenen istem gönderilemedi. Taslak korundu. Aynı düzenlemeyi yeniden denemek için Enter tuşuna basın.',
  'sessionMutation.hint.forkRunning':
    'Çatallamadan önce yanıtın tamamlanmasını bekleyin veya Esc ile durdurun.',
  'sessionMutation.hint.forkNoSession': 'Çatallamak için bir oturum başlatın veya sürdürün.',
  'sessionMutation.hint.rewindNoSession': 'Geri almak için bir oturum başlatın veya sürdürün.',
  'sessionMutation.hint.editNoSession': 'Mesaj düzenlemek için bir oturum başlatın veya sürdürün.',
  'sessionMutation.hint.editRunning':
    'Son mesajı düzenlemeden önce yanıtın tamamlanmasını bekleyin veya Esc ile durdurun.',
  'sessionMutation.hint.editing':
    'Seçilen mesaj düzenleniyor · Enter değiştir ve yeniden oluştur · Esc iptal',
  'sessionMutation.hint.editSubmitting': 'Mesaj değiştiriliyor ve geçmiş geri alınıyor…',
  'sessionMutation.hint.editResubmit':
    'Düzenlenen taslak korundu · Enter yeniden gönder · Esc iptal',
  'sessionMutation.hint.loadingFork': 'Çatallama geçmişi yükleniyor…',
  'sessionMutation.hint.loadingRewind': 'Dönülebilecek mesajlar aranıyor…',
  'sessionMutation.hint.loadingEdit': 'Son mesaj yükleniyor…',
  'sessionMutation.hint.noForkPrompts':
    'Kayıtlı kullanıcı istemi yok. Mesaj gönderip /fork komutunu yeniden çalıştırın.',
  'sessionMutation.confirm.fork.title': 'Çatallamayı onayla',
  'sessionMutation.confirm.fork.helper':
    'Alt oturum oluşturulur. Kaynak oturum ve dosyalar olduğu gibi kalır.',
  'sessionMutation.confirm.fork.suggestedTitle': 'Önerilen alt oturum',
  'sessionMutation.confirm.fork.currentSession': 'Geçerli oturum',
  'sessionMutation.confirm.fork.workspaceEligible':
    'Çalışma alanı: mevcut dosyalar · Yalıtılmış Git çalışma ağacı var ancak bu işlem için devre dışı.',
  'sessionMutation.confirm.fork.workspaceUnavailable': 'Çalışma alanı: mevcut dosyalar · {reason}.',
  'sessionMutation.confirm.fork.worktreeUnavailable': 'Yalıtılmış Git çalışma ağacı kullanılamıyor',
  'sessionMutation.confirm.fork.workspaceCurrent':
    'Çalışma alanı: mevcut dosyalar · Yalıtılmış Git çalışma ağacı oluşturulmayacak.',
  'sessionMutation.confirm.titleLabel': 'Başlık',
  'sessionMutation.confirm.sourceLabel': 'Kaynak',
  'sessionMutation.confirm.fromLabel': 'Başlangıç',
  'sessionMutation.confirm.confirmHint': 'Enter onayla · Esc iptal',
  'sessionMutation.confirm.fork.busy': 'Alt oturum oluşturuluyor…',
  'sessionMutation.confirm.rewind.title': 'Geri almayı onayla',
  'sessionMutation.confirm.rewind.filesWarning':
    'Dosyalar önizlemeden sonra değişmiş olabilir. Atlanan dosyaların üzerine yazılmaz.',
  'sessionMutation.confirm.rewind.conversationWarning':
    'Konuşma mesajları kaldırılır. Dosyalar olduğu gibi kalır.',
  'sessionMutation.confirm.scopeLabel': 'Kapsam',
  'sessionMutation.confirm.targetLabel': 'Hedef',
  'sessionMutation.confirm.impactLabel': 'Etki',
  'sessionMutation.confirm.filesUnchanged': 'değişiklik yok',
  'sessionMutation.confirm.filesLabel': 'Dosyalar',
  'sessionMutation.confirm.fileCounts': '{ready} hazır · {skipped} atlandı',
  'sessionMutation.confirm.rewind.busy': 'Geri alınıyor…',
  'sessionMutation.outcome.partial':
    'Konuşma geri alındı ancak bazı dosya değişiklikleri geri yüklenemedi.{error}',
  'sessionMutation.outcome.failedAfterRewind':
    'Konuşma geri alındı ancak dosyaları geri yükleme işlemi tamamlanmadı.{error}',
  'sessionMutation.outcome.unsafe':
    'Geri alma güvenli biçimde tamamlanmadı ({status}). {ready} dosya değişikliği hazır ve {skipped} değişiklik atlandı.',
  'sessionMutation.outcome.errorSuffix': ' Hata: {code}.',
  'sessionMutation.fork.unavailableReason': 'Çatallama yapılamıyor: {reason}',
  'sessionMutation.fork.unavailableDefault': 'Çalışma ortamı çatallama isteğini reddetti.',
  'sessionMutation.command.fork.description':
    'Dosyaları değiştirmeden kayıtlı bir kullanıcı isteminden çatalla',
  'sessionMutation.command.rewind.description':
    'Konuşmayı ve dosya değişikliklerini önceki bir isteme geri al',
  'sessionMutation.command.edit.description': 'Son istemi düzenle ve yanıtını yeniden oluştur',
  'sessionMutation.command.fork.unavailable': 'Çatallamak için bir oturum başlatın veya sürdürün.',
  'sessionMutation.command.rewind.unavailable':
    'Geri almak için bir oturum başlatın veya sürdürün.',
  'sessionMutation.command.edit.unavailable':
    'Mesaj düzenlemek için bir oturum başlatın veya sürdürün.',
};
