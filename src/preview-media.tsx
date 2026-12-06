import { Image01Icon } from '@hugeicons/core-free-icons';
import { Icon } from './icon';

import { cn } from './cn';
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
      <Icon icon={Image01Icon} className="size-8" strokeWidth={1.5} />
      <span>Add media to see it here</span>
    </div>
  );
}

export { Avatar as PreviewAvatar } from './avatar';
