import { ViewIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import { cn } from './cn';

import { PreviewContainer } from './preview-container';
import { TELEGRAM_PALETTE as PALETTE } from './preview-palettes';
import { PreviewAvatar, PreviewMediaElement } from './preview-media';
import type { PreviewMedia, PreviewProps } from './preview-types';
import { TextRender } from './text-render';

const CLOCK = new Intl.DateTimeFormat(undefined, {
  hour: '2-digit',
  minute: '2-digit',
});

const timeNow = () => CLOCK.format(new Date());

function Album({ media }: { media: readonly PreviewMedia[] }) {
  const [first, ...rest] = media;
  if (!first) return null;
  if (rest.length === 0) {
    return (
      <PreviewMediaElement className="max-h-[420px] w-full" media={first} />
    );
  }
  return (
    <div className="grid grid-cols-2 gap-0.5">
      {media.slice(0, 4).map((item, index) => (
        <div
          key={item.id}
          className={cn(
            'aspect-square overflow-hidden',
            media.length === 3 && index === 0 && 'col-span-2 aspect-[2/1]'
          )}
        >
          <PreviewMediaElement media={item} />
        </div>
      ))}
    </div>
  );
}

export function TelegramPreview({
  post,
  size,
  theme,
  className,
}: PreviewProps) {
  const palette = PALETTE[theme];
  const { author } = post;
  const { media, text } = post;
  const name = author.name ?? 'Your channel';

  return (
    <PreviewContainer
      className={cn(
        'flex flex-col',
        size === 'lg' ? 'max-w-[600px]' : 'max-w-[402px]',
        className
      )}
      style={{ color: palette.text }}
    >
      <header
        className="flex items-center gap-3 border-b px-4 py-2"
        style={{
          backgroundColor: palette.header,
          borderColor: palette.divider,
        }}
      >
        <PreviewAvatar className="size-10" name={name} src={author.avatarUrl} />
        <div className="min-w-0">
          <p className="truncate text-base font-semibold">{name}</p>
          <p className="text-sm" style={{ color: palette.textSecondary }}>
            channel
          </p>
        </div>
      </header>

      <div
        className="flex flex-1 flex-col justify-end px-3 py-4"
        style={{ background: palette.chat }}
      >
        <div
          className="w-fit max-w-[min(100%,440px)] overflow-hidden rounded-2xl rounded-bl-md shadow-sm"
          style={{ backgroundColor: palette.bubble }}
        >
          <p
            className="px-3 pt-1.5 text-sm font-semibold"
            style={{ color: palette.accent }}
          >
            {name}
          </p>
          {media.length > 0 && (
            <div className="mt-1.5">
              <Album media={media} />
            </div>
          )}
          <div className="px-3 pt-1 pb-1.5">
            {text.trim() && (
              <TextRender
                className="text-[15px] leading-5"
                linkColor={palette.link}
                text={text}
              />
            )}
            <p
              className="mt-0.5 flex items-center justify-end gap-1 text-xs"
              style={{ color: palette.textSecondary }}
            >
              <HugeiconsIcon icon={ViewIcon} className="size-3.5" />
              <span>1</span>
              <span className="ml-1">{timeNow()}</span>
            </p>
          </div>
        </div>
      </div>
    </PreviewContainer>
  );
}
