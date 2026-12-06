import { PreviewPlatform } from '../platforms';
import type {
  NetworkPost,
  PreviewNetwork,
  PreviewRenderOptions,
} from '../preview-types';
import { renderPreview } from '../render';
import { FACEBOOK_PREVIEW_CSS } from '../styles/preview-css.generated';
import { FacebookPreview } from '../facebook-preview';

export function renderFacebookPreview(
  post: NetworkPost,
  options: PreviewRenderOptions
) {
  return renderPreview(
    FacebookPreview,
    { ...post, platform: PreviewPlatform.FACEBOOK },
    options
  );
}

export const facebookPreview = {
  render: renderFacebookPreview,
  css: FACEBOOK_PREVIEW_CSS,
} satisfies PreviewNetwork<NetworkPost>;
