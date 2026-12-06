import { PreviewPlatform } from '../platforms';
import type {
  NetworkPost,
  PreviewNetwork,
  PreviewRenderOptions,
} from '../preview-types';
import { renderPreview } from '../render';
import { BLUESKY_PREVIEW_CSS } from '../styles/preview-css.generated';
import { BlueskyPreview } from '../bluesky-preview';

export function renderBlueskyPreview(
  post: NetworkPost,
  options: PreviewRenderOptions
) {
  return renderPreview(
    BlueskyPreview,
    { ...post, platform: PreviewPlatform.BLUESKY },
    options
  );
}

export const blueskyPreview = {
  render: renderBlueskyPreview,
  css: BLUESKY_PREVIEW_CSS,
} satisfies PreviewNetwork<NetworkPost>;
