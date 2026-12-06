import { Cancel01Icon, MoreHorizontalIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import type { ReactNode } from 'react';

import { cn } from './cn';

import { PreviewContainer } from './preview-container';
import { MediaPlaceholder, PreviewMediaElement } from './preview-media';
import type { PreviewMedia, PreviewSize } from './preview-types';

export interface RailAction {
  key: string;
  icon: IconSvgElement | ReactNode;
  label?: string;
  filled?: boolean;
}

export interface VerticalViewerPalette {
  surface: string;
  text: string;
  textSecondary: string;
  railBackground: string;
}

function isIcon(icon: RailAction['icon']): icon is IconSvgElement {
  return Array.isArray(icon);
}

function RailIcon({
  action,
  className,
}: {
  action: RailAction;
  className: string;
}) {
  if (!isIcon(action.icon)) return action.icon;
  return (
    <HugeiconsIcon
      className={className}
      icon={action.icon}
      strokeWidth={action.filled ? 0 : 2}
      fill={action.filled ? 'currentColor' : 'none'}
    />
  );
}

export function VerticalViewer({
  size,
  palette,
  media,
  top,
  bottom,
  rail,
  railHead,
  className,
}: {
  size: PreviewSize;
  palette: VerticalViewerPalette;
  media: PreviewMedia | undefined;
  top?: ReactNode;
  bottom?: ReactNode;
  rail: RailAction[];
  railHead?: ReactNode;
  className?: string;
}) {
  const player = (
    <>
      {media ? (
        <PreviewMediaElement className="absolute inset-0" media={media} />
      ) : (
        <MediaPlaceholder
          background="#1f1f1f"
          className="absolute inset-0"
          color="rgba(255,255,255,0.6)"
        />
      )}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/45 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/65 to-transparent" />
      {top && <div className="absolute inset-x-0 top-0">{top}</div>}
    </>
  );

  if (size === 'sm') {
    return (
      <PreviewContainer
        className={cn(
          'relative aspect-[9/16] bg-black text-white [text-shadow:0_1px_2px_rgb(0_0_0/0.35)]',
          className
        )}
      >
        {player}
        <div className="absolute right-2 bottom-6 flex w-14 flex-col items-center gap-4">
          {railHead}
          {rail.map((action) => (
            <div
              key={action.key}
              className="flex flex-col items-center gap-1 text-xs font-semibold"
            >
              <RailIcon
                action={action}
                className="size-8 drop-shadow-[0_1px_2px_rgb(0_0_0/0.4)]"
              />
              {action.label && <span>{action.label}</span>}
            </div>
          ))}
        </div>
        {bottom && (
          <div className="absolute right-[4.5rem] bottom-4 left-3">
            {bottom}
          </div>
        )}
      </PreviewContainer>
    );
  }

  return (
    <PreviewContainer
      className={cn('flex justify-center gap-4 px-4 py-6', className)}
      style={{ backgroundColor: palette.surface, color: palette.text }}
    >
      <div className="relative aspect-[9/16] h-[600px] max-h-[75vh] shrink-0 overflow-hidden rounded-xl bg-black text-white [text-shadow:0_1px_2px_rgb(0_0_0/0.35)]">
        {player}
        {bottom && <div className="absolute inset-x-3 bottom-4">{bottom}</div>}
      </div>
      <div
        className={cn(
          'flex flex-col items-center justify-end gap-3 pb-2',
          rail.length === 0 && !railHead && 'hidden'
        )}
      >
        {railHead}
        {rail.map((action) => (
          <div
            key={action.key}
            className="flex flex-col items-center gap-1 text-xs font-semibold"
          >
            <span
              className="flex size-12 items-center justify-center rounded-full"
              style={{ backgroundColor: palette.railBackground }}
            >
              <RailIcon action={action} className="size-6" />
            </span>
            {action.label && (
              <span style={{ color: palette.textSecondary }}>
                {action.label}
              </span>
            )}
          </div>
        ))}
      </div>
    </PreviewContainer>
  );
}

export function StoryProgress({ segments }: { segments: number }) {
  return (
    <div className="flex gap-1 px-2 pt-2">
      {Array.from({ length: Math.max(1, segments) }, (_, index) => (
        <span
          key={index}
          className={cn(
            'h-0.5 flex-1 rounded-full',
            index === 0 ? 'bg-white' : 'bg-white/40'
          )}
        />
      ))}
    </div>
  );
}

export function StoryViewer({
  size,
  palette,
  media,
  avatar,
  name,
  time,
  replyPlaceholder,
  reactions,
  className,
}: {
  size: PreviewSize;
  palette: VerticalViewerPalette;
  media: readonly PreviewMedia[];
  avatar: ReactNode;
  name: string;
  time: string;
  replyPlaceholder: string;
  reactions: ReactNode;
  className?: string;
}) {
  return (
    <VerticalViewer
      bottom={
        <div className="flex items-center gap-3">
          <span className="flex-1 rounded-full border border-white/70 px-4 py-2.5 text-sm text-white/90">
            {replyPlaceholder}
          </span>
          {reactions}
        </div>
      }
      className={className}
      media={media[0]}
      palette={palette}
      rail={[]}
      size={size}
      top={
        <>
          <StoryProgress segments={media.length} />
          <div className="flex items-center gap-2 px-3 pt-2.5 text-sm">
            {avatar}
            <span className="font-semibold">{name}</span>
            <span className="text-white/70">{time}</span>
            <HugeiconsIcon
              icon={MoreHorizontalIcon}
              className="ml-auto size-6"
            />
            <HugeiconsIcon icon={Cancel01Icon} className="size-6" />
          </div>
        </>
      }
    />
  );
}
