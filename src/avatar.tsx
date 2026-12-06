import { useState, type CSSProperties } from 'react';

import { cn } from './cn';
import { FALLBACK_AVATAR_URL } from './fallback-avatar';

export function Avatar({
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
  const [failedSrc, setFailedSrc] = useState<string>();
  const usable = src && src !== failedSrc ? src : undefined;
  return (
    <span
      className={cn(
        'relative flex size-8 shrink-0 overflow-hidden rounded-full select-none',
        className
      )}
      style={style}
    >
      <img
        alt={usable ? name : ''}
        className="aspect-square size-full rounded-full object-cover"
        src={usable ?? FALLBACK_AVATAR_URL}
        onError={() => setFailedSrc(src ?? undefined)}
      />
    </span>
  );
}
