import { blueskyPreview } from '../networks/bluesky';
import { definePreviewElement } from './define';

export function defineBlueskyPreviewElement(tagName = 'bluesky-preview') {
  definePreviewElement(tagName, blueskyPreview);
}
