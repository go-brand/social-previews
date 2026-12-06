import { facebookPreview } from '../networks/facebook';
import { definePreviewElement } from './define';

export function defineFacebookPreviewElement(tagName = 'facebook-preview') {
  definePreviewElement(tagName, facebookPreview);
}
