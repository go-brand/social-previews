import { cn } from './cn';
import { Avatar } from './avatar';
import {
  Globe02Icon,
  Message01Icon,
  MoreHorizontalIcon,
  PlusSignIcon,
  RepeatIcon,
  SentIcon,
  ThumbsUpIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';

import { TextRender } from './text-render';
import { PreviewContainer } from './preview-container';
import { LINKEDIN_PALETTE as PALETTE } from './preview-palettes';
import type { PreviewMedia, PreviewProps } from './preview-types';

function resolveSrc(media: PreviewMedia) {
  return media.url;
}

function MediaTile({
  media,
  mediaBg,
  className,
  overlayCount,
}: {
  media: PreviewMedia;
  mediaBg: string;
  className?: string;
  overlayCount?: number;
}) {
  const src = resolveSrc(media);

  return (
    <div
      className={cn('relative overflow-hidden', className)}
      style={{ backgroundColor: mediaBg }}
    >
      {media.kind === 'video' ? (
        <video className="size-full object-cover" muted playsInline src={src} />
      ) : (
        <img
          alt={media.alt ?? ''}
          className="size-full object-cover"
          src={src}
        />
      )}
      {overlayCount ? (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-2xl font-semibold text-white">
          +{overlayCount}
        </div>
      ) : null}
    </div>
  );
}

function MediaGrid({
  media,
  mediaBg,
}: {
  media: readonly PreviewMedia[];
  mediaBg: string;
}) {
  const items = media;
  const [first, second, third, fourth] = items;
  if (!first) return null;

  if (!second) {
    return (
      <MediaTile
        className="max-h-[460px] w-full"
        media={first}
        mediaBg={mediaBg}
      />
    );
  }

  if (!third) {
    return (
      <div className="grid grid-cols-2 gap-0.5">
        <MediaTile className="aspect-square" media={first} mediaBg={mediaBg} />
        <MediaTile className="aspect-square" media={second} mediaBg={mediaBg} />
      </div>
    );
  }

  if (!fourth) {
    return (
      <div className="grid grid-cols-2 grid-rows-2 gap-0.5">
        <MediaTile
          className="row-span-2 h-full"
          media={first}
          mediaBg={mediaBg}
        />
        <MediaTile className="aspect-square" media={second} mediaBg={mediaBg} />
        <MediaTile className="aspect-square" media={third} mediaBg={mediaBg} />
      </div>
    );
  }

  const remaining = items.length - 4;
  return (
    <div className="grid grid-cols-2 grid-rows-2 gap-0.5">
      <MediaTile className="aspect-square" media={first} mediaBg={mediaBg} />
      <MediaTile className="aspect-square" media={second} mediaBg={mediaBg} />
      <MediaTile className="aspect-square" media={third} mediaBg={mediaBg} />
      <MediaTile
        className="aspect-square"
        media={fourth}
        mediaBg={mediaBg}
        overlayCount={remaining > 0 ? remaining : undefined}
      />
    </div>
  );
}

function ActionButton({
  icon,
  label,
  color,
}: {
  icon: IconSvgElement;
  label: string;
  color: string;
}) {
  return (
    <div
      className="flex flex-1 items-center justify-center gap-1.5 py-2.5 text-sm font-semibold"
      style={{ color }}
    >
      <HugeiconsIcon icon={icon} className="size-5" />
      <span>{label}</span>
    </div>
  );
}

export function LinkedInPreview({
  size,
  post,
  theme,
  className,
}: PreviewProps) {
  const palette = PALETTE[theme];
  const media = post.format === 'post' ? post.media : [];

  const name = post.author.name ?? 'Your name';
  const avatarUrl = post.author.avatarUrl ?? undefined;

  return (
    <PreviewContainer
      className={cn(
        size === 'lg' ? 'max-w-[552px]' : 'max-w-[380px]',
        className
      )}
      style={{
        backgroundColor: palette.surface,
        color: palette.textPrimary,
      }}
    >
      <div className="flex items-start gap-2 px-4 pt-3">
        <Avatar className="size-12" name={name} src={avatarUrl} />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1 text-sm font-semibold">
            <span className="truncate">{name}</span>
            <span
              className="font-normal"
              style={{ color: palette.textSecondary }}
            >
              · 1st
            </span>
          </div>
          <p
            className="truncate text-xs"
            style={{ color: palette.textSecondary }}
          >
            Your LinkedIn headline
          </p>
          <div
            className="flex items-center gap-1 text-xs"
            style={{ color: palette.textSecondary }}
          >
            <span>Now</span>
            <span>·</span>
            <HugeiconsIcon icon={Globe02Icon} className="size-3" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1 text-sm font-semibold"
            style={{ color: palette.link }}
          >
            <HugeiconsIcon icon={PlusSignIcon} className="size-4" />
            <span>Follow</span>
          </div>
          <HugeiconsIcon
            icon={MoreHorizontalIcon}
            className="size-5"
            style={{ color: palette.textSecondary }}
          />
        </div>
      </div>

      {post.text && (
        <TextRender
          className="px-4 py-2"
          linkColor={palette.link}
          text={post.text}
        />
      )}

      {media.length > 0 && (
        <div className="mt-1">
          <MediaGrid media={media} mediaBg={palette.mediaBg} />
        </div>
      )}

      <div
        className="mt-1 flex items-center border-t px-2 py-0.5"
        style={{ borderColor: palette.border }}
      >
        <ActionButton
          color={palette.textSecondary}
          icon={ThumbsUpIcon}
          label="Like"
        />
        <ActionButton
          color={palette.textSecondary}
          icon={Message01Icon}
          label="Comment"
        />
        <ActionButton
          color={palette.textSecondary}
          icon={RepeatIcon}
          label="Repost"
        />
        <ActionButton
          color={palette.textSecondary}
          icon={SentIcon}
          label="Send"
        />
      </div>
    </PreviewContainer>
  );
}
