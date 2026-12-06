import {
  useCallback,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';

import { stylePreviewRoot } from './styles/preview-sheet';

export function openPreviewRoot(host: HTMLElement) {
  const shadow = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
  stylePreviewRoot(shadow);
  return shadow;
}

export function ShadowSurface({
  className,
  style,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  const attach = useCallback((host: HTMLDivElement | null) => {
    if (host) setShadow(openPreviewRoot(host));
  }, []);

  return (
    <div
      ref={attach}
      className={className}
      style={style}
      data-social-preview=""
    >
      {shadow && createPortal(children, shadow)}
    </div>
  );
}
