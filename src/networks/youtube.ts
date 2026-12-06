import { PreviewPlatform } from '../platforms';
import type {
  NetworkPost,
  PreviewNetwork,
  PreviewRenderOptions,
} from '../preview-types';
import { renderPreview } from '../render';
import { YOUTUBE_PREVIEW_CSS } from '../styles/preview-css.generated';
import { YouTubePreview } from '../youtube-preview';

export function renderYouTubePreview(
  post: NetworkPost,
  options: PreviewRenderOptions
) {
  return renderPreview(
    YouTubePreview,
    { ...post, platform: PreviewPlatform.YOUTUBE },
    options
  );
}

export const youTubePreview = {
  render: renderYouTubePreview,
  css: YOUTUBE_PREVIEW_CSS,
} satisfies PreviewNetwork<NetworkPost>;
