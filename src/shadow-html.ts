import type { PreviewNetwork, PreviewRenderOptions } from './preview-types';

export function shadowHtml<P>(
  network: PreviewNetwork<P>,
  post: P,
  options: PreviewRenderOptions
) {
  return `<div data-social-preview><template shadowrootmode="open"><style data-social-previews>${network.css}</style>${network.render(post, options)}</template></div>`;
}
