import { telegramPreview } from '../networks/telegram';
import { definePreviewElement } from './define';

export function defineTelegramPreviewElement(tagName = 'telegram-preview') {
  definePreviewElement(tagName, telegramPreview);
}
