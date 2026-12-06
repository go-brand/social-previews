import { mountMarkup } from './mount';
import { postPreview } from './post-preview';
import type {
  PreviewNetwork,
  PreviewSize,
  PreviewTheme,
} from './preview-types';

export const POST_PREVIEW_TAG = 'post-preview';

function sizeOf(value: string | null) {
  const size: PreviewSize = value === 'sm' ? 'sm' : 'lg';
  return size;
}

function themeOf(value: string | null) {
  const theme: PreviewTheme = value === 'dark' ? 'dark' : 'light';
  return theme;
}

export function definePreviewElement<P>(
  tagName: string,
  network: PreviewNetwork<P>
) {
  if (typeof customElements === 'undefined' || customElements.get(tagName)) {
    return;
  }

  class PreviewElement extends HTMLElement {
    static observedAttributes = ['size', 'theme', 'unframed'];

    #post: P | undefined;

    get post() {
      return this.#post;
    }

    set post(post: P | undefined) {
      this.#post = post;
      this.#render();
    }

    connectedCallback() {
      this.#render();
    }

    attributeChangedCallback() {
      this.#render();
    }

    #render() {
      if (!this.isConnected) return;
      const markup = this.#post
        ? network.render(this.#post, {
            size: sizeOf(this.getAttribute('size')),
            theme: themeOf(this.getAttribute('theme')),
            framed: !this.hasAttribute('unframed'),
          })
        : '';
      mountMarkup(this, markup, network.css);
    }
  }

  customElements.define(tagName, PreviewElement);
}

export function definePostPreviewElement(tagName = POST_PREVIEW_TAG) {
  definePreviewElement(tagName, postPreview);
}
