import type { CSSProperties, ReactNode } from 'react';

import { cn } from './cn';

export function PreviewContainer({
  className,
  style,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'w-full overflow-hidden rounded-lg border border-(--preview-frame)',
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}
