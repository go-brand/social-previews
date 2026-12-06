import { youTubePreview } from '../networks/youtube';
import { definePreviewElement } from './define';

export function defineYouTubePreviewElement(tagName = 'youtube-preview') {
  definePreviewElement(tagName, youTubePreview);
}
