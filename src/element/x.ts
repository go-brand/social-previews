import { xPreview } from '../networks/x';
import { definePreviewElement } from './define';

export function defineXPreviewElement(tagName = 'x-preview') {
  definePreviewElement(tagName, xPreview);
}
