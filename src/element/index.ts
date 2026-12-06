import { postPreview } from '../post-preview';
import { definePreviewElement } from './define';

export { definePreviewElement } from './define';

export const POST_PREVIEW_TAG = 'post-preview';

export function definePostPreviewElement(tagName = POST_PREVIEW_TAG) {
  definePreviewElement(tagName, postPreview);
}
