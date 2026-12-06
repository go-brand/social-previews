import { discordPreview } from '../networks/discord';
import { definePreviewElement } from './define';

export function defineDiscordPreviewElement(tagName = 'discord-preview') {
  definePreviewElement(tagName, discordPreview);
}
