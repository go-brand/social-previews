import { cn } from './cn';

import { PreviewContainer } from './preview-container';
import { DISCORD_PALETTE as PALETTE } from './preview-palettes';
import { PreviewAvatar, PreviewMediaElement } from './preview-media';
import type { PreviewProps } from './preview-types';
import { TextRender } from './text-render';

const DISCORD_BLURPLE = '#5865f2';

const CLOCK = new Intl.DateTimeFormat(undefined, {
  hour: 'numeric',
  minute: '2-digit',
});

const timeNow = () => CLOCK.format(new Date());

export function DiscordPreview({ post, size, theme, className }: PreviewProps) {
  const palette = PALETTE[theme];
  const { author } = post;
  const { media, text } = post;
  const name = author.name ?? 'Your server';

  return (
    <PreviewContainer
      className={cn(
        size === 'lg' ? 'max-w-[600px]' : 'max-w-[402px]',
        className
      )}
      style={{ backgroundColor: palette.surface, color: palette.text }}
    >
      <article className="flex gap-4 px-4 py-3">
        <PreviewAvatar
          className="mt-0.5 size-10 shrink-0"
          name={name}
          src={author.avatarUrl}
        />
        <div className="min-w-0 flex-1">
          <header className="flex flex-wrap items-center gap-x-1.5">
            <span
              className="truncate text-base leading-[22px] font-medium"
              style={{ color: palette.name }}
            >
              {name}
            </span>
            <span
              className="rounded px-1 text-[10px] leading-4 font-semibold text-white"
              style={{ backgroundColor: DISCORD_BLURPLE }}
            >
              APP
            </span>
            <span className="text-xs" style={{ color: palette.meta }}>
              Today at {timeNow()}
            </span>
          </header>
          {text.trim() && (
            <TextRender
              className="text-base leading-[22px]"
              linksOnly
              linkColor={palette.link}
              text={text}
            />
          )}
          {media.length > 0 && (
            <div
              className={cn(
                'mt-1 grid max-w-[550px] gap-1',
                media.length > 1 && 'grid-cols-2'
              )}
            >
              {media.map((entry) => (
                <div
                  key={entry.id}
                  className={cn(
                    'overflow-hidden rounded-lg',
                    media.length > 1 ? 'aspect-square' : 'max-h-[350px] w-fit'
                  )}
                  style={{ backgroundColor: palette.mediaBg }}
                >
                  <PreviewMediaElement
                    className={
                      media.length > 1 ? undefined : 'max-h-[350px] w-auto'
                    }
                    media={entry}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </article>
    </PreviewContainer>
  );
}
