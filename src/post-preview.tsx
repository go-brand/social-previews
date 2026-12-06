import { Alert02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import type { ComponentType } from 'react';

import { BlueskyPreview } from './bluesky-preview';
import { cn } from './cn';
import { DiscordPreview } from './discord-preview';
import { FacebookPreview } from './facebook-preview';
import { GoogleBusinessPreview } from './google-business-preview';
import { InstagramPreview } from './instagram-preview';
import { isolatedPreview } from './isolated-preview';
import { LinkedInPreview } from './linkedin-preview';
import { MastodonPreview } from './mastodon-preview';
import { PinterestPreview } from './pinterest-preview';
import { isPreviewPlatform, PreviewPlatform } from './platforms';
import type { PreviewProps } from './preview-types';
import { TelegramPreview } from './telegram-preview';
import { ThreadsPreview } from './threads-preview';
import { TikTokPreview } from './tiktok-preview';
import { XPreview } from './x-preview';
import { YouTubePreview } from './youtube-preview';

const PREVIEWS: Record<PreviewPlatform, ComponentType<PreviewProps>> = {
  [PreviewPlatform.BLUESKY]: BlueskyPreview,
  [PreviewPlatform.X]: XPreview,
  [PreviewPlatform.LINKEDIN]: LinkedInPreview,
  [PreviewPlatform.INSTAGRAM]: InstagramPreview,
  [PreviewPlatform.YOUTUBE]: YouTubePreview,
  [PreviewPlatform.FACEBOOK]: FacebookPreview,
  [PreviewPlatform.TIKTOK]: TikTokPreview,
  [PreviewPlatform.THREADS]: ThreadsPreview,
  [PreviewPlatform.PINTEREST]: PinterestPreview,
  [PreviewPlatform.GOOGLE_BUSINESS]: GoogleBusinessPreview,
  [PreviewPlatform.MASTODON]: MastodonPreview,
  [PreviewPlatform.TELEGRAM]: TelegramPreview,
  [PreviewPlatform.DISCORD]: DiscordPreview,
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
      <HugeiconsIcon icon={Alert02Icon} className="size-4 shrink-0" />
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

export const PostPreview = isolatedPreview(PlatformPreview);
