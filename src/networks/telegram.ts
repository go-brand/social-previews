import { PreviewPlatform } from '../platforms';
import type {
  NetworkPost,
  PreviewNetwork,
  PreviewRenderOptions,
} from '../preview-types';
import { renderPreview } from '../render';
import { TELEGRAM_PREVIEW_CSS } from '../styles/preview-css.generated';
import { TelegramPreview } from '../telegram-preview';

export function renderTelegramPreview(
  post: NetworkPost,
  options: PreviewRenderOptions
) {
  return renderPreview(
    TelegramPreview,
    { ...post, platform: PreviewPlatform.TELEGRAM },
    options
  );
}

export const telegramPreview = {
  render: renderTelegramPreview,
  css: TELEGRAM_PREVIEW_CSS,
} satisfies PreviewNetwork<NetworkPost>;
