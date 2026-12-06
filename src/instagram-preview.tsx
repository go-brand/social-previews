import {
  Bookmark02Icon,
  BubbleChatIcon,
  FavouriteIcon,
  MoreHorizontalIcon,
  MusicNote01Icon,
  RepeatIcon,
  SentIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';

import { cn } from './cn';

import { PreviewContainer } from './preview-container';
import { INSTAGRAM_PALETTE as PALETTE, isVertical } from './preview-palettes';
import { handleOf } from './preview-content';
import {
  MediaPlaceholder,
  PreviewAvatar,
  PreviewMediaElement,
} from './preview-media';
import type { PreviewMedia, PreviewProps, PreviewTheme } from './preview-types';
import { FoldedText, TextRender } from './text-render';
import { StoryViewer, VerticalViewer } from './vertical-viewer';

const IG_BLUE = '#0095f6';

type Palette = (typeof PALETTE)[PreviewTheme];

function feedAspect(media: PreviewMedia | undefined) {
  if (!media?.width || !media.height) return 4 / 5;
  return Math.min(1.91, Math.max(4 / 5, media.width / media.height));
}

function Action({ icon }: { icon: IconSvgElement }) {
  return <HugeiconsIcon icon={icon} className="size-6" strokeWidth={1.8} />;
}

function InstagramFeedPost({ post, size, theme, className }: PreviewProps) {
  const palette = PALETTE[theme];
  const { author, media, text } = post;
  const username = handleOf(author.handle) ?? 'yourhandle';
  const firstComment = post.options?.firstComment;
  const usernameLabel = <span className="font-semibold">{username}</span>;

  return (
    <PreviewContainer
      className={cn(
        size === 'lg' ? 'max-w-[470px]' : 'max-w-[402px]',
        className
      )}
      style={{ backgroundColor: palette.surface, color: palette.text }}
    >
      <header className="flex items-center gap-2.5 px-3 py-2.5 text-sm">
        <PreviewAvatar
          className="size-8"
          name={username}
          src={author.avatarUrl}
        />
        <div className="flex min-w-0 flex-1 items-center gap-1">
          <span className="truncate font-semibold">{username}</span>
          {size === 'lg' && (
            <span style={{ color: palette.textSecondary }}>• now</span>
          )}
        </div>
        <HugeiconsIcon icon={MoreHorizontalIcon} className="size-6" />
      </header>

      <FeedMedia media={media} palette={palette} />
      <FeedActions media={media} palette={palette} />

      <div className="space-y-1 px-3 pb-3 text-sm">
        {text.trim() && (
          <FoldedText
            className="text-sm leading-[18px]"
            lead={<>{usernameLabel} </>}
            linkColor={palette.link}
            maxChars={125}
            maxLines={2}
            moreColor={palette.textSecondary}
            moreLabel="more"
            text={text}
          />
        )}
        {firstComment?.trim() && (
          <TextRender
            className="text-sm leading-[18px]"
            lead={<>{usernameLabel} </>}
            linkColor={palette.link}
            text={firstComment}
          />
        )}
        {size === 'sm' && (
          <p className="text-xs" style={{ color: palette.textSecondary }}>
            Just now
          </p>
        )}
      </div>
    </PreviewContainer>
  );
}

function FeedMedia({
  media,
  palette,
}: {
  media: readonly PreviewMedia[];
  palette: Palette;
}) {
  const [first] = media;
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        aspectRatio: feedAspect(first),
        backgroundColor: palette.mediaBg,
      }}
    >
      {first ? (
        <PreviewMediaElement media={first} />
      ) : (
        <MediaPlaceholder
          background={palette.mediaBg}
          color={palette.textSecondary}
        />
      )}
      {media.length > 1 && (
        <span className="absolute top-3 right-3 rounded-full bg-black/70 px-2 py-0.5 text-xs font-medium text-white">
          1/{media.length}
        </span>
      )}
    </div>
  );
}

function FeedActions({
  media,
  palette,
}: {
  media: readonly PreviewMedia[];
  palette: Palette;
}) {
  return (
    <div className="relative flex items-center gap-4 px-3 pt-3 pb-2">
      <Action icon={FavouriteIcon} />
      <Action icon={BubbleChatIcon} />
      <Action icon={SentIcon} />
      {media.length > 1 && (
        <div className="absolute left-1/2 flex -translate-x-1/2 gap-1">
          {media.slice(0, 5).map((m, index) => (
            <span
              key={m.id}
              className="size-1.5 rounded-full"
              style={{
                backgroundColor: index === 0 ? IG_BLUE : palette.dotIdle,
              }}
            />
          ))}
        </div>
      )}
      <span className="ml-auto">
        <Action icon={Bookmark02Icon} />
      </span>
    </div>
  );
}

export function InstagramPreview(props: PreviewProps) {
  const { post, size, theme, className } = props;
  const { author } = post;
  if (!isVertical(post.format)) return <InstagramFeedPost {...props} />;

  const palette = PALETTE[theme];
  const { media } = post;
  const username = handleOf(author.handle) ?? 'yourhandle';
  const avatar = (
    <PreviewAvatar
      className="size-8 border border-white/20"
      name={username}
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
        name={username}
        palette={viewerPalette}
        reactions={
          <>
            <HugeiconsIcon icon={FavouriteIcon} className="size-7" />
            <HugeiconsIcon icon={SentIcon} className="size-7" />
          </>
        }
        replyPlaceholder="Send message"
        size={size}
        time="now"
      />
    );
  }

  const { text } = post;

  return (
    <VerticalViewer
      bottom={
        <div className="space-y-2.5 text-sm">
          <div className="flex items-center gap-2.5">
            {avatar}
            <span className="truncate font-semibold">{username}</span>
            <span className="rounded-lg border border-white/60 px-2.5 py-1 text-xs font-semibold">
              Follow
            </span>
          </div>
          {text.trim() && (
            <FoldedText
              className="text-sm leading-[18px]"
              linkColor="#ffffff"
              maxChars={60}
              maxLines={1}
              moreColor="rgba(255,255,255,0.7)"
              moreLabel="more"
              text={text}
            />
          )}
          <div className="flex items-center gap-1.5 text-xs">
            <HugeiconsIcon icon={MusicNote01Icon} className="size-3.5" />
            <span className="truncate">{username} · Original audio</span>
          </div>
        </div>
      }
      className={className}
      media={media[0]}
      palette={viewerPalette}
      rail={[
        { key: 'like', icon: FavouriteIcon },
        { key: 'comment', icon: BubbleChatIcon },
        { key: 'repost', icon: RepeatIcon },
        { key: 'share', icon: SentIcon },
        { key: 'more', icon: MoreHorizontalIcon },
      ]}
      size={size}
    />
  );
}
