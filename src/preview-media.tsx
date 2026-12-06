import { Image01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import type { CSSProperties } from 'react';

import { cn } from './cn';
import { Avatar } from './avatar';
import type { PreviewMedia } from './preview-types';

export function PreviewMediaElement({
  media,
  className,
  fit = 'cover',
}: {
  media: PreviewMedia;
  className?: string;
  fit?: 'cover' | 'contain';
}) {
  const fitClass = fit === 'cover' ? 'object-cover' : 'object-contain';
  if (media.kind === 'video') {
    return (
      <video
        aria-label={media.alt || 'Post video'}
        className={cn('size-full', fitClass, className)}
        muted
        playsInline
        preload="metadata"
        src={media.url}
      />
    );
  }
  return (
    <img
      alt={media.alt ?? ''}
      className={cn('size-full', fitClass, className)}
      src={media.url}
    />
  );
}

export function MediaPlaceholder({
  background,
  color,
  className,
}: {
  background: string;
  color: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex size-full flex-col items-center justify-center gap-2 text-sm',
        className
      )}
      style={{ backgroundColor: background, color }}
    >
      <HugeiconsIcon icon={Image01Icon} className="size-8" strokeWidth={1.5} />
      <span>Add media to see it here</span>
    </div>
  );
}

export function PreviewAvatar({
  src,
  name,
  className,
  style,
}: {
  src: string | null | undefined;
  name: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <Avatar
      className={cn('size-10', className)}
      name={name}
      src={src}
      style={style}
    />
  );
}
