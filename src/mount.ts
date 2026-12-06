import { FALLBACK_AVATAR_URL } from './fallback-avatar';
import { morphInto } from './morph';
import type { PreviewNetwork, PreviewRenderOptions } from './preview-types';
import { stylePreviewRoot } from './styles/preview-sheet';

const watchedRoots = new WeakSet<ShadowRoot>();

function replaceBrokenAvatar(event: Event) {
  const image = event.target;
  if (
    !(image instanceof HTMLImageElement) ||
    !image.hasAttribute('data-avatar')
  )
    return;
  if (image.getAttribute('src') === FALLBACK_AVATAR_URL) return;
  image.alt = '';
  image.src = FALLBACK_AVATAR_URL;
}

export function mountMarkup(host: HTMLElement, markup: string, css: string) {
  const shadow = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
  stylePreviewRoot(shadow, css);
  if (!watchedRoots.has(shadow)) {
    shadow.addEventListener('error', replaceBrokenAvatar, true);
    watchedRoots.add(shadow);
  }
  morphInto(shadow, markup);
  return shadow;
}

export function mountPreview<P>(
  host: HTMLElement,
  network: PreviewNetwork<P>,
  post: P,
  options: PreviewRenderOptions
) {
  return mountMarkup(host, network.render(post, options), network.css);
}
