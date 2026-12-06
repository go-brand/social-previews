import {
  BubbleChatIcon,
  Download04Icon,
  Link01Icon,
  LockIcon,
  MoreHorizontalIcon,
  MusicNote01Icon,
  PlayIcon,
  Share08Icon,
  ShuffleIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';

import { cn } from './cn';

import { PreviewContainer } from './preview-container';
import { YOUTUBE_PALETTE as PALETTE } from './preview-palettes';
import { handleOf } from './preview-content';
import {
  MediaPlaceholder,
  PreviewAvatar,
  PreviewMediaElement,
} from './preview-media';
import type { PreviewMedia, PreviewProps } from './preview-types';
import { FoldedText } from './text-render';
import { VerticalViewer } from './vertical-viewer';

const VISIBILITY_BADGE = {
  unlisted: { icon: Link01Icon, label: 'Unlisted' },
  private: { icon: LockIcon, label: 'Private' },
} as const;

function Pill({
  icon,
  label,
  background,
}: {
  icon: IconSvgElement;
  label?: string;
  background: string;
}) {
  return (
    <span
      className={cn(
        'flex h-9 shrink-0 items-center gap-1.5 rounded-full text-sm font-medium',
        label ? 'px-4' : 'w-9 justify-center'
      )}
      style={{ backgroundColor: background }}
    >
      <HugeiconsIcon icon={icon} className="size-5" />
      {label && <span>{label}</span>}
    </span>
  );
}

function Player({
  video,
  thumbnail,
}: {
  video: PreviewMedia | undefined;
  thumbnail: PreviewMedia | undefined;
}) {
  const poster = thumbnail ?? (video?.kind === 'video' ? undefined : video);
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-black">
      {poster ? (
        <PreviewMediaElement media={poster} />
      ) : video ? (
        <PreviewMediaElement fit="contain" media={video} />
      ) : (
        <MediaPlaceholder background="#000000" color="rgba(255,255,255,0.6)" />
      )}
      {(poster || video) && (
        <span className="absolute top-1/2 left-1/2 flex h-12 w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-[#ff0033] text-white">
          <HugeiconsIcon
            icon={PlayIcon}
            className="size-6"
            fill="currentColor"
            strokeWidth={0}
          />
        </span>
      )}
    </div>
  );
}

function YouTubeWatchPage({ post, size, theme, className }: PreviewProps) {
  const palette = PALETTE[theme];
  const { author } = post;
  const options = post.options?.youtube;
  const [video] = post.media;
  const thumbnail = options?.thumbnail;
  const title = options?.title?.trim() || 'Untitled video';
  const description = post.text;
  const name = author.name ?? 'Your channel';
  const visibility =
    options?.privacy && options.privacy !== 'public'
      ? VISIBILITY_BADGE[options.privacy]
      : undefined;

  const badge = visibility && (
    <span
      className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-medium"
      style={{ backgroundColor: palette.pill, color: palette.textSecondary }}
    >
      <HugeiconsIcon icon={visibility.icon} className="size-3.5" />
      {visibility.label}
    </span>
  );

  const avatar = (
    <PreviewAvatar
      className={size === 'lg' ? 'size-10' : 'size-8'}
      name={name}
      src={author.avatarUrl}
    />
  );
  const subscribe = (
    <span
      className="flex h-9 shrink-0 items-center rounded-full px-4 text-sm font-medium"
      style={{
        backgroundColor: palette.subscribeBg,
        color: palette.subscribeText,
      }}
    >
      Subscribe
    </span>
  );

  if (size === 'sm') {
    return (
      <PreviewContainer
        className={cn('max-w-[402px]', className)}
        style={{ backgroundColor: palette.surface, color: palette.text }}
      >
        <Player thumbnail={thumbnail} video={video} />
        <div className="space-y-3 px-3 pt-3 pb-4">
          <div>
            <h3 className="line-clamp-2 text-lg leading-6 font-bold">
              {title}
            </h3>
            <p
              className="mt-1 flex flex-wrap items-center gap-1.5 text-xs"
              style={{ color: palette.textSecondary }}
            >
              <span>No views</span>
              <span>Just now</span>
              {badge}
              <span className="font-medium" style={{ color: palette.text }}>
                ...more
              </span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            {avatar}
            <span className="min-w-0 flex-1 truncate text-sm font-medium">
              {name}
            </span>
            {subscribe}
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            <span
              className="flex h-9 shrink-0 items-center gap-3 rounded-full px-3"
              style={{ backgroundColor: palette.pill }}
            >
              <HugeiconsIcon icon={ThumbsUpIcon} className="size-5" />
              <span className="h-5 w-px bg-current opacity-20" />
              <HugeiconsIcon icon={ThumbsDownIcon} className="size-5" />
            </span>
            <Pill background={palette.pill} icon={Share08Icon} label="Share" />
            <Pill background={palette.pill} icon={ShuffleIcon} label="Remix" />
            <Pill
              background={palette.pill}
              icon={Download04Icon}
              label="Download"
            />
          </div>
        </div>
      </PreviewContainer>
    );
  }

  return (
    <PreviewContainer
      className={cn('max-w-[640px]', className)}
      style={{ backgroundColor: palette.surface, color: palette.text }}
    >
      <div className="p-4">
        <div className="overflow-hidden rounded-xl">
          <Player thumbnail={thumbnail} video={video} />
        </div>
        <h3 className="mt-3 text-xl leading-7 font-bold">{title}</h3>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          {avatar}
          <div className="min-w-0">
            <p className="truncate text-base font-medium">{name}</p>
          </div>
          {subscribe}
          <div className="ml-auto flex items-center gap-2">
            <span
              className="flex h-9 items-center gap-3 rounded-full px-4"
              style={{ backgroundColor: palette.pill }}
            >
              <HugeiconsIcon icon={ThumbsUpIcon} className="size-5" />
              <span className="h-5 w-px bg-current opacity-20" />
              <HugeiconsIcon icon={ThumbsDownIcon} className="size-5" />
            </span>
            <Pill background={palette.pill} icon={Share08Icon} label="Share" />
            <Pill background={palette.pill} icon={MoreHorizontalIcon} />
          </div>
        </div>
        <div
          className="mt-3 rounded-xl p-3 text-sm leading-5"
          style={{ backgroundColor: palette.pill }}
        >
          <p className="flex flex-wrap items-center gap-2 font-medium">
            <span>No views</span>
            <span>Just now</span>
            {badge}
          </p>
          {description.trim() && (
            <FoldedText
              className="text-sm leading-5"
              ellipsis="... "
              linkColor={palette.link}
              maxChars={200}
              maxLines={3}
              moreClassName="font-medium"
              moreColor={palette.text}
              moreLabel="more"
              text={description}
            />
          )}
        </div>
      </div>
    </PreviewContainer>
  );
}

export function YouTubePreview(props: PreviewProps) {
  const { post, size, theme, className } = props;
  const { author } = post;
  if (post.format !== 'short') return <YouTubeWatchPage {...props} />;

  const palette = PALETTE[theme];
  const [video] = post.media;
  const handle = handleOf(author.handle) ?? 'yourchannel';
  const title = post.options?.youtube?.title?.trim();

  return (
    <VerticalViewer
      bottom={
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <PreviewAvatar
              className="size-8"
              name={handle}
              src={author.avatarUrl}
            />
            <span className="truncate font-medium">@{handle}</span>
            <span className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#0f0f0f] [text-shadow:none]">
              Subscribe
            </span>
          </div>
          {title && <p className="line-clamp-2 leading-5">{title}</p>}
          <div className="flex items-center gap-1.5 text-xs">
            <HugeiconsIcon icon={MusicNote01Icon} className="size-3.5" />
            <span className="truncate">Original sound</span>
          </div>
        </div>
      }
      className={className}
      media={video}
      palette={{
        surface: palette.surface,
        text: palette.text,
        textSecondary: palette.text,
        railBackground: palette.pill,
      }}
      rail={[
        { key: 'like', icon: ThumbsUpIcon, label: 'Like', filled: true },
        {
          key: 'dislike',
          icon: ThumbsDownIcon,
          label: 'Dislike',
          filled: true,
        },
        { key: 'comment', icon: BubbleChatIcon, label: '0', filled: true },
        { key: 'share', icon: Share08Icon, label: 'Share' },
        { key: 'remix', icon: ShuffleIcon, label: 'Remix' },
      ]}
      size={size}
    />
  );
}
