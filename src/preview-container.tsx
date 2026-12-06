import type { Child, CSSProperties } from '#jsx/jsx-runtime';

import { cn } from './cn';

export function PreviewContainer({
  className,
  style,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  children: Child;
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
