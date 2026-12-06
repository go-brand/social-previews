import { PreviewPlatform } from '../platforms';
import type {
  NetworkPost,
  PreviewNetwork,
  PreviewRenderOptions,
} from '../preview-types';
import { renderPreview } from '../render';
import { DISCORD_PREVIEW_CSS } from '../styles/preview-css.generated';
import { DiscordPreview } from '../discord-preview';

export function renderDiscordPreview(
  post: NetworkPost,
  options: PreviewRenderOptions
) {
  return renderPreview(
    DiscordPreview,
    { ...post, platform: PreviewPlatform.DISCORD },
    options
  );
}

export const discordPreview = {
  render: renderDiscordPreview,
  css: DISCORD_PREVIEW_CSS,
} satisfies PreviewNetwork<NetworkPost>;
