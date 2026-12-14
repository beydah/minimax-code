import { resolveRuntimeLocale } from '@mavis/shared/runtime-i18n';
import type { ChannelOutboundMessageInput } from './adapter.js';
import { resolveLocalRuntimeLocale } from '../runtime/locale.js';

const ELECTRON_NET_FETCH_BYTESTRING_CODE = 'ELECTRON_NET_FETCH_BYTESTRING';
const ELECTRON_NET_FETCH_BYTESTRING_MESSAGE = 'Electron network response header is not supported';

const executionFailedZh =
  '本次请求处理失败，请稍后重试。若持续失败，请在客户端查看任务详情或提交日志。';
const executionFailedEn =
  'This request could not be completed. Please try again later. If the issue persists, check the task details in the client or submit logs.';
const executionFailedTr =
  'Bu istek tamamlanamadı. Lütfen daha sonra tekrar deneyin. Sorun devam ederse istemciden görev ayrıntılarını kontrol edin veya günlükleri gönderin.';
const unsupportedUpstreamResponseZh =
  '上游服务返回了不兼容的响应，本次请求未完成，请稍后重试。若持续失败，请在客户端查看任务详情或提交日志。';
const unsupportedUpstreamResponseEn =
  'The upstream service returned an incompatible response. This request could not be completed. Please try again later. If the issue persists, check the task details in the client or submit logs.';
const unsupportedUpstreamResponseTr =
  'Yukarı akış hizmeti uyumsuz bir yanıt döndürdü. Bu istek tamamlanamadı. Lütfen daha sonra tekrar deneyin. Sorun devam ederse istemciden görev ayrıntılarını kontrol edin veya günlükleri gönderin.';

/**
 * Converts an internal execution failure into the only form that may reach an
 * IM transport. The original text, media, questionnaire, and error detail can
 * contain partial output or sensitive upstream data, so none are retained.
 * Route metadata remains unchanged and the regular delivery path records only
 * the actual transport outcome.
 */
export function prepareChannelOutboundMessage(
  input: ChannelOutboundMessageInput,
): ChannelOutboundMessageInput {
  if (!input.error) return input;
  return {
    ctx: input.ctx,
    text: executionFailureReplyText(input.error),
    ...(input.sessionId ? { sessionId: input.sessionId } : {}),
    ...(input.queueItemId ? { queueItemId: input.queueItemId } : {}),
  };
}

function executionFailureReplyText(error: string): string {
  const runtimeLocale = resolveRuntimeLocale(resolveLocalRuntimeLocale());
  if (
    error.includes(ELECTRON_NET_FETCH_BYTESTRING_CODE) ||
    error.includes(ELECTRON_NET_FETCH_BYTESTRING_MESSAGE)
  ) {
    if (runtimeLocale === 'zh-Hans') return unsupportedUpstreamResponseZh;
    if (runtimeLocale === 'tr') return unsupportedUpstreamResponseTr;
    return unsupportedUpstreamResponseEn;
  }
  if (runtimeLocale === 'zh-Hans') return executionFailedZh;
  if (runtimeLocale === 'tr') return executionFailedTr;
  return executionFailedEn;
}
