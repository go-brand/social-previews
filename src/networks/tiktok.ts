import { PreviewPlatform } from '../platforms';
import type {
  NetworkPost,
  PreviewNetwork,
  PreviewRenderOptions,
} from '../preview-types';
import { renderPreview } from '../render';
import { TIKTOK_PREVIEW_CSS } from '../styles/preview-css.generated';
import { TikTokPreview } from '../tiktok-preview';

export function renderTikTokPreview(
  post: NetworkPost,
  options: PreviewRenderOptions
) {
  return renderPreview(
    TikTokPreview,
    { ...post, platform: PreviewPlatform.TIKTOK },
    options
  );
}

export const tikTokPreview = {
  render: renderTikTokPreview,
  css: TIKTOK_PREVIEW_CSS,
} satisfies PreviewNetwork<NetworkPost>;
