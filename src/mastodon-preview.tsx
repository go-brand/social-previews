import {
  Bookmark02Icon,
  BubbleChatIcon,
  MoreHorizontalIcon,
  RepeatIcon,
  StarIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import { cn } from './cn';

import { postEntries } from './preview-content';
import { PreviewContainer } from './preview-container';
import { MASTODON_PALETTE as COLORS } from './preview-palettes';
import { PreviewAvatar } from './preview-media';
import type { PreviewMedia, PreviewProps } from './preview-types';

function MastodonMedia({ media }: { media: readonly PreviewMedia[] }) {
  if (media.length === 0) return null;
  return (
    <div
      className={cn(
        'mt-3 grid overflow-hidden rounded-xl border border-current/15',
        media.length > 1 && 'grid-cols-2 gap-0.5'
      )}
    >
      {media.map((item) => {
        const src = item.url;
        if (!src) return null;
        return item.kind === 'video' ? (
          <video
            key={item.id}
            src={src}
            aria-label={item.alt || 'Post video'}
            controls
            muted
            playsInline
            className="max-h-96 w-full bg-black"
          />
        ) : item.kind === 'image' ? (
          <img
            key={item.id}
            src={src}
            alt={item.alt ?? ''}
            className={cn(
              'w-full object-cover',
              media.length === 1 ? 'max-h-96' : 'aspect-square'
            )}
          />
        ) : null;
      })}
    </div>
  );
}

export function MastodonPreview({
  post,
  size,
  theme,
  className,
}: PreviewProps) {
  const { author } = post;
  const items = postEntries(post);
  const colors = COLORS[theme];
  const handle = author.handle?.replace(/^@/, '');

  return (
    <PreviewContainer
      className={cn(
        size === 'sm' ? 'max-w-[390px]' : 'max-w-[600px]',
        className
      )}
      style={colors}
    >
      {items.map((item, index) => (
        <article
          key={item.id}
          className="flex gap-3 border-b p-4 last:border-b-0"
          style={{ borderColor: colors.borderColor }}
        >
          <div className="flex shrink-0 flex-col items-center">
            <PreviewAvatar
              className="size-[46px] rounded-lg"
              name={author.name ?? handle ?? ''}
              src={author.avatarUrl}
            />
            {index < items.length - 1 && (
              <div
                className="mt-2 min-h-6 w-0.5 flex-1"
                style={{ backgroundColor: colors.borderColor }}
              />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <header className="flex items-start gap-2 text-[15px] leading-5">
              <div className="flex min-w-0 flex-1 flex-col">
                {author.name && (
                  <span className="truncate font-semibold">{author.name}</span>
                )}
                {handle && (
                  <span className="truncate text-sm opacity-60">@{handle}</span>
                )}
              </div>
              <span className="shrink-0 text-sm opacity-60">now</span>
            </header>
            <p className="mt-1 text-[15px] leading-5 break-words whitespace-pre-wrap">
              {item.text}
            </p>
            <MastodonMedia media={item.media} />
            <div
              className="mt-4 flex max-w-sm items-center justify-between opacity-55"
              aria-hidden="true"
            >
              <HugeiconsIcon icon={BubbleChatIcon} className="size-[18px]" />
              <HugeiconsIcon icon={RepeatIcon} className="size-[18px]" />
              <HugeiconsIcon icon={StarIcon} className="size-[18px]" />
              <HugeiconsIcon icon={Bookmark02Icon} className="size-[18px]" />
              <HugeiconsIcon
                icon={MoreHorizontalIcon}
                className="size-[18px]"
              />
            </div>
          </div>
        </article>
      ))}
    </PreviewContainer>
  );
}
