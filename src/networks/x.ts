import { PreviewPlatform } from '../platforms';
import type {
  NetworkPost,
  PreviewNetwork,
  PreviewRenderOptions,
} from '../preview-types';
import { renderPreview } from '../render';
import { X_PREVIEW_CSS } from '../styles/preview-css.generated';
import { XPreview } from '../x-preview';

export function renderXPreview(
  post: NetworkPost,
  options: PreviewRenderOptions
) {
  return renderPreview(
    XPreview,
    { ...post, platform: PreviewPlatform.X },
    options
  );
}

export const xPreview = {
  render: renderXPreview,
  css: X_PREVIEW_CSS,
} satisfies PreviewNetwork<NetworkPost>;
