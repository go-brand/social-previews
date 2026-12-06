import { PreviewPlatform } from '../platforms';
import type {
  NetworkPost,
  PreviewNetwork,
  PreviewRenderOptions,
} from '../preview-types';
import { renderPreview } from '../render';
import { INSTAGRAM_PREVIEW_CSS } from '../styles/preview-css.generated';
import { InstagramPreview } from '../instagram-preview';

export function renderInstagramPreview(
  post: NetworkPost,
  options: PreviewRenderOptions
) {
  return renderPreview(
    InstagramPreview,
    { ...post, platform: PreviewPlatform.INSTAGRAM },
    options
  );
}

export const instagramPreview = {
  render: renderInstagramPreview,
  css: INSTAGRAM_PREVIEW_CSS,
} satisfies PreviewNetwork<NetworkPost>;
