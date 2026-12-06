import {
  Bookmark02Icon,
  BubbleChatIcon,
  FavouriteIcon,
  MusicNote01Icon,
  PlusSignIcon,
  Search01Icon,
  Share08Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import { cn } from './cn';

import { handleOf } from './preview-content';
import { PreviewAvatar } from './preview-media';
import { TIKTOK_PALETTE as PALETTE } from './preview-palettes';
import type { PreviewProps } from './preview-types';
import { FoldedText } from './text-render';
import { VerticalViewer } from './vertical-viewer';

const TIKTOK_RED = '#fe2c55';

export function TikTokPreview({ post, size, theme, className }: PreviewProps) {
  const { author } = post;
  const { media, text } = post;
  const photoMode = media.length > 0 && media[0]?.kind !== 'video';
  const username = handleOf(author.handle) ?? 'yourhandle';

  const avatarWithFollow = (
    <div className="relative mb-2">
      <PreviewAvatar
        className="size-12 border border-white"
        name={username}
        src={author.avatarUrl}
      />
      <span
        className="absolute -bottom-2 left-1/2 flex size-5 -translate-x-1/2 items-center justify-center rounded-full text-white"
        style={{ backgroundColor: TIKTOK_RED }}
      >
        <HugeiconsIcon icon={PlusSignIcon} className="size-3" strokeWidth={3} />
      </span>
    </div>
  );

  const disc = (
    <div className="mt-1 flex size-11 items-center justify-center rounded-full bg-[#2b2b2b] ring-8 ring-[#161616]/80">
      <PreviewAvatar
        className="size-6"
        name={username}
        src={author.avatarUrl}
      />
    </div>
  );

  return (
    <VerticalViewer
      bottom={
        <div className="space-y-1.5 text-[15px] leading-5">
          <p className="font-semibold">{username}</p>
          {text.trim() && (
            <FoldedText
              className="text-[15px] leading-5"
              linkColor="#ffffff"
              maxChars={80}
              maxLines={2}
              moreClassName="font-semibold"
              moreColor="#ffffff"
              moreLabel="more"
              text={text}
            />
          )}
          {photoMode && media.length > 1 ? (
            <div className="flex gap-1 pt-1">
              {media.map((m, index) => (
                <span
                  key={m.id}
                  className={cn(
                    'h-1 flex-1 rounded-full',
                    index === 0 ? 'bg-white' : 'bg-white/35'
                  )}
                />
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-sm">
              <HugeiconsIcon icon={MusicNote01Icon} className="size-4" />
              <span className="truncate">original sound - {username}</span>
            </div>
          )}
        </div>
      }
      className={className}
      media={media[0]}
      palette={PALETTE[theme]}
      rail={[
        { key: 'like', icon: FavouriteIcon, label: '0', filled: true },
        { key: 'comment', icon: BubbleChatIcon, label: '0', filled: true },
        { key: 'save', icon: Bookmark02Icon, label: '0', filled: true },
        { key: 'share', icon: Share08Icon, label: '0' },
        ...(size === 'sm' ? [{ key: 'disc', icon: disc }] : []),
      ]}
      railHead={avatarWithFollow}
      size={size}
      top={
        size === 'sm' && (
          <div className="relative flex items-center justify-center gap-5 pt-3 text-[17px] font-semibold">
            <span className="text-white/65">Following</span>
            <span className="relative">
              For You
              <span className="absolute -bottom-1.5 left-1/2 h-[3px] w-7 -translate-x-1/2 rounded-full bg-white" />
            </span>
            <HugeiconsIcon
              icon={Search01Icon}
              className="absolute top-3 right-4 size-6"
            />
          </div>
        )
      }
    />
  );
}
