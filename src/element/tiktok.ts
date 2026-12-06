import { tikTokPreview } from '../networks/tiktok';
import { definePreviewElement } from './define';

export function defineTikTokPreviewElement(tagName = 'tiktok-preview') {
  definePreviewElement(tagName, tikTokPreview);
}
