import { PreviewPlatform } from '../platforms';
import type {
  NetworkPost,
  PreviewNetwork,
  PreviewRenderOptions,
} from '../preview-types';
import { renderPreview } from '../render';
import { MASTODON_PREVIEW_CSS } from '../styles/preview-css.generated';
import { MastodonPreview } from '../mastodon-preview';

export function renderMastodonPreview(
  post: NetworkPost,
  options: PreviewRenderOptions
) {
  return renderPreview(
    MastodonPreview,
    { ...post, platform: PreviewPlatform.MASTODON },
    options
  );
}

export const mastodonPreview = {
  render: renderMastodonPreview,
  css: MASTODON_PREVIEW_CSS,
} satisfies PreviewNetwork<NetworkPost>;
