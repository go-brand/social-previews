import { PreviewPlatform } from '../platforms';
import type {
  NetworkPost,
  PreviewNetwork,
  PreviewRenderOptions,
} from '../preview-types';
import { renderPreview } from '../render';
import { LINKEDIN_PREVIEW_CSS } from '../styles/preview-css.generated';
import { LinkedInPreview } from '../linkedin-preview';

export function renderLinkedInPreview(
  post: NetworkPost,
  options: PreviewRenderOptions
) {
  return renderPreview(
    LinkedInPreview,
    { ...post, platform: PreviewPlatform.LINKEDIN },
    options
  );
}

export const linkedInPreview = {
  render: renderLinkedInPreview,
  css: LINKEDIN_PREVIEW_CSS,
} satisfies PreviewNetwork<NetworkPost>;
