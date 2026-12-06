import type { CSSProperties } from '#jsx/jsx-runtime';

import { cn } from './cn';
import { FALLBACK_AVATAR_URL } from './fallback-avatar';

export function Avatar({
  src,
  name,
  className,
  rounded = 'rounded-full',
  style,
}: {
  src: string | null | undefined;
  name: string;
  className: string;
  rounded?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={cn(
        'relative flex shrink-0 overflow-hidden select-none',
        rounded,
        className
      )}
      style={style}
    >
      <img
        alt={src ? name : ''}
        className="aspect-square size-full rounded-full object-cover"
        data-avatar
        src={src || FALLBACK_AVATAR_URL}
      />
    </span>
  );
}
