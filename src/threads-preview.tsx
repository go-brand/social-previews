import {
  BubbleChatIcon,
  FavouriteIcon,
  MoreHorizontalIcon,
  RepeatIcon,
  SentIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import { cn } from './cn';

import { PreviewContainer } from './preview-container';
import { THREADS_PALETTE as PALETTE, threadsSurface } from './preview-palettes';
import { handleOf, postEntries } from './preview-content';
import { PreviewAvatar, PreviewMediaElement } from './preview-media';
import type { PreviewMedia, PreviewProps } from './preview-types';
import { TextRender } from './text-render';

const THREADS_ACTIONS = [
  { key: 'like', icon: FavouriteIcon },
  { key: 'reply', icon: BubbleChatIcon },
  { key: 'repost', icon: RepeatIcon },
  { key: 'share', icon: SentIcon },
];

function ThreadsMedia({
  media,
  mediaBg,
  border,
}: {
  media: readonly PreviewMedia[];
  mediaBg: string;
  border: string;
}) {
  const [first] = media;
  if (!first) return null;
  if (media.length === 1) {
    return (
      <div
        className="mt-2 w-fit max-w-full overflow-hidden rounded-lg border"
        style={{ backgroundColor: mediaBg, borderColor: border }}
      >
        <PreviewMediaElement
          className="max-h-[430px] w-auto max-w-full"
          media={first}
        />
      </div>
    );
  }
  return (
    <div className="no-scrollbar mt-2 -mr-4 flex gap-1.5 overflow-x-auto pr-4">
      {media.map((item) => (
        <div
          key={item.id}
          className="h-[250px] shrink-0 overflow-hidden rounded-lg border"
          style={{
            aspectRatio:
              item.width && item.height ? item.width / item.height : 4 / 5,
            backgroundColor: mediaBg,
            borderColor: border,
          }}
        >
          <PreviewMediaElement media={item} />
        </div>
      ))}
    </div>
  );
}

export function ThreadsPreview({ post, size, theme, className }: PreviewProps) {
  const palette = PALETTE[theme];
  const { author } = post;
  const items = postEntries(post);
  const username = handleOf(author.handle) ?? 'yourhandle';

  return (
    <PreviewContainer
      className={cn(
        size === 'lg' ? 'max-w-[600px]' : 'max-w-[402px]',
        className
      )}
      style={{
        backgroundColor: threadsSurface({ post, size, theme }),
        color: palette.text,
      }}
    >
      {items.map((item, index) => {
        const hasNext = index < items.length - 1;
        const media = item.media;
        return (
          <article key={item.id} className="relative flex gap-3 px-4 pt-3 pb-3">
            {hasNext && (
              <div
                className="absolute top-[54px] bottom-0 left-[34px] w-0.5 rounded-full"
                style={{ backgroundColor: palette.connector }}
              />
            )}
            <PreviewAvatar
              className="size-9 shrink-0"
              name={username}
              src={author.avatarUrl}
            />
            <div className="min-w-0 flex-1">
              <header className="flex items-center gap-1.5 text-[15px] leading-5">
                <span className="truncate font-semibold">{username}</span>
                <span style={{ color: palette.textSecondary }}>now</span>
                <HugeiconsIcon
                  icon={MoreHorizontalIcon}
                  className="ml-auto size-5 shrink-0"
                  style={{ color: palette.textSecondary }}
                />
              </header>
              {item.text?.trim() && (
                <TextRender
                  className="mt-0.5 text-[15px] leading-[21px]"
                  linkColor={palette.link}
                  text={item.text}
                />
              )}
              <ThreadsMedia
                border={palette.border}
                media={media}
                mediaBg={palette.mediaBg}
              />
              <div
                className="mt-2 -ml-2 flex items-center gap-1"
                style={{ color: palette.action }}
              >
                {THREADS_ACTIONS.map(({ key, icon }) => (
                  <span
                    key={key}
                    className="flex size-9 items-center justify-center"
                  >
                    <HugeiconsIcon
                      icon={icon}
                      className="size-5"
                      strokeWidth={1.8}
                    />
                  </span>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </PreviewContainer>
  );
}
