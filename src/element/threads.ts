import { threadsPreview } from '../networks/threads';
import { definePreviewElement } from './define';

export function defineThreadsPreviewElement(tagName = 'threads-preview') {
  definePreviewElement(tagName, threadsPreview);
}
