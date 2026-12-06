import { googleBusinessPreview } from '../networks/google-business';
import { definePreviewElement } from './define';

export function defineGoogleBusinessPreviewElement(
  tagName = 'google-business-preview'
) {
  definePreviewElement(tagName, googleBusinessPreview);
}
