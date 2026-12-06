import { instagramPreview } from '../networks/instagram';
import { definePreviewElement } from './define';

export function defineInstagramPreviewElement(tagName = 'instagram-preview') {
  definePreviewElement(tagName, instagramPreview);
}
