import { linkedInPreview } from '../networks/linkedin';
import { definePreviewElement } from './define';

export function defineLinkedInPreviewElement(tagName = 'linkedin-preview') {
  definePreviewElement(tagName, linkedInPreview);
}
