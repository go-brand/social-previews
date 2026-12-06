import { createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';

import { PlatformPreview } from './post-preview';
import { PreviewBody } from './preview-body';
import type { PreviewPost, PreviewSize, PreviewTheme } from './preview-types';
import { openPreviewRoot } from './shadow-surface';

export const POST_PREVIEW_TAG = 'post-preview';

function sizeOf(value: string | null) {
  const size: PreviewSize = value === 'sm' ? 'sm' : 'lg';
  return size;
}

function themeOf(value: string | null) {
  const theme: PreviewTheme = value === 'dark' ? 'dark' : 'light';
  return theme;
}

export function definePostPreviewElement(tagName = POST_PREVIEW_TAG) {
  if (typeof customElements === 'undefined' || customElements.get(tagName)) {
    return;
  }

  class PostPreviewElement extends HTMLElement {
    static observedAttributes = ['size', 'theme', 'unframed'];

    #post: PreviewPost | undefined;
    #root: Root | undefined;

    get post() {
      return this.#post;
    }

    set post(post: PreviewPost | undefined) {
      this.#post = post;
      this.#render();
    }

    connectedCallback() {
      this.#root ??= createRoot(openPreviewRoot(this));
      this.#render();
    }

    disconnectedCallback() {
      queueMicrotask(() => {
        if (this.isConnected) return;
        this.#root?.unmount();
        this.#root = undefined;
      });
    }

    attributeChangedCallback() {
      this.#render();
    }

    #render() {
      if (!this.#root) return;
      if (!this.#post) {
        this.#root.render(null);
        return;
      }
      this.#root.render(
        createElement(PreviewBody, {
          Preview: PlatformPreview,
          post: this.#post,
          size: sizeOf(this.getAttribute('size')),
          theme: themeOf(this.getAttribute('theme')),
          framed: !this.hasAttribute('unframed'),
        })
      );
    }
  }

  customElements.define(tagName, PostPreviewElement);
}
