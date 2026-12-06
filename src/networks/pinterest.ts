import { PreviewPlatform } from '../platforms';
import type {
  NetworkPost,
  PreviewNetwork,
  PreviewRenderOptions,
} from '../preview-types';
import { renderPreview } from '../render';
import { PINTEREST_PREVIEW_CSS } from '../styles/preview-css.generated';
import { PinterestPreview } from '../pinterest-preview';

export function renderPinterestPreview(
  post: NetworkPost,
  options: PreviewRenderOptions
) {
  return renderPreview(
    PinterestPreview,
    { ...post, platform: PreviewPlatform.PINTEREST },
    options
  );
}

export const pinterestPreview = {
  render: renderPinterestPreview,
  css: PINTEREST_PREVIEW_CSS,
} satisfies PreviewNetwork<NetworkPost>;
