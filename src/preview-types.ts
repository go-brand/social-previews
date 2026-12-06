import type { PreviewPlatform } from './platforms';

export type { PreviewPlatform } from './platforms';

export type PreviewSize = 'sm' | 'lg';

export type PreviewTheme = 'light' | 'dark';

export type PreviewFormat = 'post' | 'reel' | 'story' | 'short' | 'article';

export type PreviewMediaKind = 'image' | 'video';

export interface PreviewMedia {
  id: string;
  kind: PreviewMediaKind;
  url?: string;
  alt?: string;
  width?: number;
  height?: number;
}

export interface PreviewAuthor {
  name?: string;
  handle?: string;
  avatarUrl?: string;
  verified?: boolean;
}

export interface PreviewEntry {
  id: string;
  text: string;
  media: readonly PreviewMedia[];
}

export type YouTubePrivacy = 'public' | 'unlisted' | 'private';

export interface PreviewOptions {
  firstComment?: string;
  youtube?: {
    title?: string;
    thumbnail?: PreviewMedia;
    privacy?: YouTubePrivacy;
  };
  pinterest?: {
    title?: string;
    link?: string;
    board?: string;
  };
  googleBusiness?: {
    callToAction?: string;
  };
}

export interface PreviewPost {
  platform: PreviewPlatform;
  format: PreviewFormat;
  author: PreviewAuthor;
  text: string;
  media: readonly PreviewMedia[];
  replies?: readonly PreviewEntry[];
  options?: PreviewOptions;
}

export interface PreviewProps {
  post: PreviewPost;
  size: PreviewSize;
  theme: PreviewTheme;
  className?: string;
}

export interface PreviewRenderOptions {
  size: PreviewSize;
  theme: PreviewTheme;
  framed?: boolean;
}

export type NetworkPost = Omit<PreviewPost, 'platform'>;

export type PreviewRender<P> = (
  post: P,
  options: PreviewRenderOptions
) => string;

export interface PreviewNetwork<P> {
  render: PreviewRender<P>;
  css: string;
}

export type PreviewSurface = (args: {
  post: Pick<PreviewPost, 'format'>;
  size: PreviewSize;
  theme: PreviewTheme;
}) => string;

export interface PreviewNetwork<P> {
  render: PreviewRender<P>;
  css: string;
}
