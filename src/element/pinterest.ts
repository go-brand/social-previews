import { pinterestPreview } from '../networks/pinterest';
import { definePreviewElement } from './define';

export function definePinterestPreviewElement(tagName = 'pinterest-preview') {
  definePreviewElement(tagName, pinterestPreview);
}
