import {
  BubbleChatIcon,
  Cancel01Icon,
  Globe02Icon,
  MoreHorizontalIcon,
  MusicNote01Icon,
  Share08Icon,
  ThumbsUpIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';

import { cn } from './cn';

import { PreviewContainer } from './preview-container';
import { FACEBOOK_PALETTE as PALETTE, isVertical } from './preview-palettes';
import { PreviewAvatar, PreviewMediaElement } from './preview-media';
import type { PreviewMedia, PreviewProps, PreviewTheme } from './preview-types';
import { FoldedText, TextRender } from './text-render';
import { StoryViewer, VerticalViewer } from './vertical-viewer';

const LARGE_TEXT_MAX_CHARS = 85;

type Palette = (typeof PALETTE)[PreviewTheme];

function Tile({
  media,
  mediaBg,
  className,
  more,
}: {
  media: PreviewMedia;
  mediaBg: string;
  className?: string;
  more?: number;
}) {
  return (
    <div
      className={cn('relative overflow-hidden', className)}
      style={{ backgroundColor: mediaBg }}
    >
      <PreviewMediaElement media={media} />
      {more ? (
        <div className="absolute inset-0 flex items-center justify-center bg-black/45 text-3xl font-bold text-white">
          +{more}
        </div>
      ) : null}
    </div>
  );
}

function PhotoGrid({
  media,
  mediaBg,
}: {
  media: readonly PreviewMedia[];
  mediaBg: string;
}) {
  const [a, b, c, d, e] = media;
  if (!a) return null;
  if (!b) {
    return (
      <Tile className="max-h-[600px] w-full" media={a} mediaBg={mediaBg} />
    );
  }
  if (!c) {
    return (
      <div className="grid grid-cols-2 gap-0.5">
        <Tile className="aspect-square" media={a} mediaBg={mediaBg} />
        <Tile className="aspect-square" media={b} mediaBg={mediaBg} />
      </div>
    );
  }
  if (!d) {
    return (
      <div className="grid grid-cols-2 gap-0.5">
        <Tile className="col-span-2 aspect-[2/1]" media={a} mediaBg={mediaBg} />
        <Tile className="aspect-square" media={b} mediaBg={mediaBg} />
        <Tile className="aspect-square" media={c} mediaBg={mediaBg} />
      </div>
    );
  }
  if (!e) {
    return (
      <div className="grid grid-cols-3 gap-0.5">
        <Tile className="col-span-3 aspect-[3/2]" media={a} mediaBg={mediaBg} />
        <Tile className="aspect-square" media={b} mediaBg={mediaBg} />
        <Tile className="aspect-square" media={c} mediaBg={mediaBg} />
        <Tile className="aspect-square" media={d} mediaBg={mediaBg} />
      </div>
    );
  }
  return (
    <div className="grid grid-cols-6 gap-0.5">
      <Tile className="col-span-3 aspect-square" media={a} mediaBg={mediaBg} />
      <Tile className="col-span-3 aspect-square" media={b} mediaBg={mediaBg} />
      <Tile className="col-span-2 aspect-square" media={c} mediaBg={mediaBg} />
      <Tile className="col-span-2 aspect-square" media={d} mediaBg={mediaBg} />
      <Tile
        className="col-span-2 aspect-square"
        media={e}
        mediaBg={mediaBg}
        more={media.length - 5 || undefined}
      />
    </div>
  );
}

function Action({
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
      className="flex flex-1 items-center justify-center gap-2 py-1.5 text-[15px] font-semibold"
      style={{ color }}
    >
      <HugeiconsIcon icon={icon} className="size-5" />
      <span>{label}</span>
    </div>
  );
}

function FacebookFeedPost({ post, size, theme, className }: PreviewProps) {
  const palette = PALETTE[theme];
  const { author, text, media } = post;
  const name = author.name ?? 'Your Page';
  const firstComment =
    post.format === 'post' ? post.options?.firstComment?.trim() : undefined;

  return (
    <PreviewContainer
      className={cn(
        size === 'lg' ? 'max-w-[590px]' : 'max-w-[402px]',
        className
      )}
      style={{ backgroundColor: palette.surface, color: palette.text }}
    >
      <header className="flex items-start gap-2 px-4 pt-3">
        <PreviewAvatar name={name} src={author.avatarUrl} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] leading-5 font-semibold">{name}</p>
          <p
            className="flex items-center gap-1 text-[13px] leading-4"
            style={{ color: palette.textSecondary }}
          >
            <span>Just now</span>
            <span>·</span>
            <HugeiconsIcon icon={Globe02Icon} className="size-3" />
          </p>
        </div>
        <div
          className="flex items-center gap-3"
          style={{ color: palette.textSecondary }}
        >
          <HugeiconsIcon icon={MoreHorizontalIcon} className="size-5" />
          {size === 'lg' && (
            <HugeiconsIcon icon={Cancel01Icon} className="size-5" />
          )}
        </div>
      </header>

      <PostText
        largeText={media.length === 0}
        palette={palette}
        size={size}
        text={text}
      />

      {media.length > 0 && (
        <PhotoGrid media={media} mediaBg={palette.mediaBg} />
      )}

      <div className="px-4">
        <div
          className="mt-1 flex items-center border-t py-1"
          style={{ borderColor: palette.divider }}
        >
          {FEED_ACTIONS.map((action) => (
            <Action
              key={action.label}
              color={palette.textSecondary}
              icon={action.icon}
              label={action.label}
            />
          ))}
        </div>
      </div>

      {firstComment && (
        <FirstComment
          avatarSrc={author.avatarUrl}
          name={name}
          palette={palette}
          text={firstComment}
        />
      )}
      <div className="pb-1" />
    </PreviewContainer>
  );
}

const FEED_ACTIONS = [
  { icon: ThumbsUpIcon, label: 'Like' },
  { icon: BubbleChatIcon, label: 'Comment' },
  { icon: Share08Icon, label: 'Share' },
];

function PostText({
  text,
  largeText,
  size,
  palette,
}: {
  text: string;
  largeText: boolean;
  size: PreviewProps['size'];
  palette: Palette;
}) {
  if (!text.trim()) return <div className="h-3" />;
  const fitsLarge =
    largeText &&
    [...text].length <= LARGE_TEXT_MAX_CHARS &&
    text.split('\n').length <= 3;
  if (fitsLarge) {
    return (
      <TextRender
        className="px-4 pt-3 pb-4 text-2xl leading-7"
        linkColor={palette.link}
        text={text}
      />
    );
  }
  return (
    <FoldedText
      className="px-4 pt-3 pb-3 text-[15px] leading-5"
      linkColor={palette.link}
      maxChars={size === 'lg' ? 250 : 180}
      maxLines={5}
      moreClassName="font-semibold"
      moreColor={palette.text}
      moreLabel="See more"
      text={text}
    />
  );
}

function FirstComment({
  name,
  avatarSrc,
  text,
  palette,
}: {
  name: string;
  avatarSrc: string | null | undefined;
  text: string;
  palette: Palette;
}) {
  return (
    <div
      className="flex items-start gap-1.5 border-t px-4 py-2"
      style={{ borderColor: palette.divider }}
    >
      <PreviewAvatar className="size-8" name={name} src={avatarSrc} />
      <div className="min-w-0">
        <div
          className="rounded-2xl px-3 py-2"
          style={{ backgroundColor: palette.bubble }}
        >
          <p className="text-[13px] leading-4 font-semibold">{name}</p>
          <TextRender
            className="text-[15px] leading-5"
            linkColor={palette.link}
            text={text}
          />
        </div>
        <p
          className="mt-0.5 flex gap-3 px-3 text-xs font-semibold"
          style={{ color: palette.textSecondary }}
        >
          <span className="font-normal">Just now</span>
          <span>Like</span>
          <span>Reply</span>
        </p>
      </div>
    </div>
  );
}

export function FacebookPreview(props: PreviewProps) {
  const { post, size, theme, className } = props;
  const { author } = post;
  if (!isVertical(post.format)) return <FacebookFeedPost {...props} />;

  const palette = PALETTE[theme];
  const { media } = post;
  const name = author.name ?? 'Your Page';
  const avatar = (
    <PreviewAvatar
      className="size-9 border border-white/20"
      name={name}
      src={author.avatarUrl}
    />
  );
  const viewerPalette = {
    surface: palette.surface,
    text: palette.text,
    textSecondary: palette.textSecondary,
    railBackground: palette.railBackground,
  };

  if (post.format === 'story') {
    return (
      <StoryViewer
        avatar={avatar}
        className={className}
        media={media}
        name={name}
        palette={viewerPalette}
        reactions={<HugeiconsIcon icon={ThumbsUpIcon} className="size-7" />}
        replyPlaceholder="Send message…"
        size={size}
        time="Just now"
      />
    );
  }

  const { text } = post;

  return (
    <VerticalViewer
      bottom={
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            {avatar}
            <span className="truncate font-semibold">{name}</span>
            <span>·</span>
            <span className="font-semibold">Follow</span>
          </div>
          {text.trim() && (
            <FoldedText
              className="text-sm leading-[18px]"
              linkColor="#ffffff"
              maxChars={70}
              maxLines={2}
              moreClassName="font-semibold"
              moreColor="#ffffff"
              moreLabel="See more"
              text={text}
            />
          )}
          <div className="flex items-center gap-1.5 text-xs">
            <HugeiconsIcon icon={MusicNote01Icon} className="size-3.5" />
            <span className="truncate">{name} · Original audio</span>
          </div>
        </div>
      }
      className={className}
      media={media[0]}
      palette={viewerPalette}
      rail={[
        { key: 'like', icon: ThumbsUpIcon, label: 'Like' },
        { key: 'comment', icon: BubbleChatIcon, label: 'Comment' },
        { key: 'share', icon: Share08Icon, label: 'Share' },
        { key: 'more', icon: MoreHorizontalIcon },
      ]}
      size={size}
    />
  );
}
