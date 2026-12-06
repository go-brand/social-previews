import { mastodonPreview } from '../networks/mastodon';
import { definePreviewElement } from './define';

export function defineMastodonPreviewElement(tagName = 'mastodon-preview') {
  definePreviewElement(tagName, mastodonPreview);
}
