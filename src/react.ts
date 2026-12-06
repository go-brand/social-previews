import {
  createElement,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  type CSSProperties,
} from 'react';

import { mountMarkup } from './mount';
import { postPreview } from './post-preview';
import type {
  PreviewPost,
  PreviewNetwork,
  PreviewSize,
  PreviewTheme,
} from './preview-types';

const useMountEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

export interface PreviewHostProps {
  size: PreviewSize;
  theme: PreviewTheme;
  framed?: boolean;
  className?: string;
  style?: CSSProperties;
}

export interface PostPreviewProps extends PreviewHostProps {
  post: PreviewPost;
}

export interface NetworkPreviewProps<P> extends PreviewHostProps {
  network: PreviewNetwork<P>;
  post: P;
}

export function NetworkPreview<P>({
  network,
  post,
  size,
  theme,
  framed = true,
  className,
  style,
}: NetworkPreviewProps<P>) {
  const { render, css } = network;
  const host = useRef<HTMLDivElement>(null);
  const markup = useMemo(
    () => render(post, { size, theme, framed }),
    [render, post, size, theme, framed]
  );
  useMountEffect(() => {
    if (host.current) mountMarkup(host.current, markup, css);
  }, [markup, css]);
  return createElement('div', {
    ref: host,
    className,
    style,
    'data-social-preview': '',
  });
}

export function PostPreview(props: PostPreviewProps) {
  return createElement(NetworkPreview<PreviewPost>, {
    ...props,
    network: postPreview,
  });
}
