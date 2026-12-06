import { PreviewPlatform } from '../platforms';
import type {
  NetworkPost,
  PreviewNetwork,
  PreviewRenderOptions,
} from '../preview-types';
import { renderPreview } from '../render';
import { THREADS_PREVIEW_CSS } from '../styles/preview-css.generated';
import { ThreadsPreview } from '../threads-preview';

export function renderThreadsPreview(
  post: NetworkPost,
  options: PreviewRenderOptions
) {
  return renderPreview(
    ThreadsPreview,
    { ...post, platform: PreviewPlatform.THREADS },
    options
  );
}

export const threadsPreview = {
  render: renderThreadsPreview,
  css: THREADS_PREVIEW_CSS,
} satisfies PreviewNetwork<NetworkPost>;
