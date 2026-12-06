import { Alert02Icon } from '@hugeicons/core-free-icons';
import type { Html } from '#jsx/jsx-runtime';

import { Icon } from './icon';

import { BlueskyPreview } from './bluesky-preview';
import { cn } from './cn';
import { DiscordPreview } from './discord-preview';
import { FacebookPreview } from './facebook-preview';
import { GoogleBusinessPreview } from './google-business-preview';
import { InstagramPreview } from './instagram-preview';
import { LinkedInPreview } from './linkedin-preview';
import { MastodonPreview } from './mastodon-preview';
import { PinterestPreview } from './pinterest-preview';
import { isPreviewPlatform, type PreviewPlatform } from './platforms';
import type {
  PreviewNetwork,
  PreviewPost,
  PreviewProps,
  PreviewRenderOptions,
} from './preview-types';
import { renderPreview } from './render';
import { PREVIEW_CSS } from './styles/preview-css.generated';
import { TelegramPreview } from './telegram-preview';
import { ThreadsPreview } from './threads-preview';
import { TikTokPreview } from './tiktok-preview';
import { XPreview } from './x-preview';
import { YouTubePreview } from './youtube-preview';

const PREVIEWS: Record<PreviewPlatform, (props: PreviewProps) => Html> = {
  bluesky: BlueskyPreview,
  x: XPreview,
  linkedin: LinkedInPreview,
  instagram: InstagramPreview,
  youtube: YouTubePreview,
  facebook: FacebookPreview,
  tiktok: TikTokPreview,
  threads: ThreadsPreview,
  pinterest: PinterestPreview,
  'google-business': GoogleBusinessPreview,
  mastodon: MastodonPreview,
  telegram: TelegramPreview,
  discord: DiscordPreview,
};

function UnknownPlatformPreview({ post, className }: PreviewProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex w-full items-center justify-center gap-2 rounded-sm border border-[#e4e4e7] bg-[#f4f4f5] p-4 text-sm text-[#18181b]',
        className
      )}
    >
      <Icon icon={Alert02Icon} className="size-4 shrink-0" />
      <span>Unknown platform: {JSON.stringify(post.platform)}</span>
    </div>
  );
}

export function PlatformPreview(props: PreviewProps) {
  const { platform } = props.post;
  const Preview = isPreviewPlatform(platform)
    ? PREVIEWS[platform]
    : UnknownPlatformPreview;
  return <Preview {...props} />;
}

export function renderPostPreview(
  post: PreviewPost,
  options: PreviewRenderOptions
) {
  return renderPreview(PlatformPreview, post, options);
}

export const postPreview = {
  render: renderPostPreview,
  css: PREVIEW_CSS,
} satisfies PreviewNetwork<PreviewPost>;
