import { PreviewPlatform } from '../platforms';
import type {
  NetworkPost,
  PreviewNetwork,
  PreviewRenderOptions,
} from '../preview-types';
import { renderPreview } from '../render';
import { GOOGLE_BUSINESS_PREVIEW_CSS } from '../styles/preview-css.generated';
import { GoogleBusinessPreview } from '../google-business-preview';

export function renderGoogleBusinessPreview(
  post: NetworkPost,
  options: PreviewRenderOptions
) {
  return renderPreview(
    GoogleBusinessPreview,
    { ...post, platform: PreviewPlatform.GOOGLE_BUSINESS },
    options
  );
}

export const googleBusinessPreview = {
  render: renderGoogleBusinessPreview,
  css: GOOGLE_BUSINESS_PREVIEW_CSS,
} satisfies PreviewNetwork<NetworkPost>;
