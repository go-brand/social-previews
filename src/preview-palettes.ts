import { PreviewPlatform } from './platforms';

import type {
  PreviewPost,
  PreviewSize,
  PreviewSurface,
  PreviewTheme,
} from './preview-types';

export interface XPalette {
  surface: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
  mediaBg: string;
  connector: string;
}

export const X_PALETTE: Record<PreviewTheme, XPalette> = {
  light: {
    surface: '#ffffff',
    textPrimary: '#0f1419',
    textSecondary: '#536471',
    border: '#cfd9de',
    mediaBg: '#f7f9f9',
    connector: '#cfd9de',
  },
  dark: {
    surface: '#000000',
    textPrimary: '#e7e9ea',
    textSecondary: '#71767b',
    border: '#2f3336',
    mediaBg: '#16181c',
    connector: '#333639',
  },
};

export interface LinkedInPalette {
  surface: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
  link: string;
  mediaBg: string;
}

export const LINKEDIN_PALETTE: Record<PreviewTheme, LinkedInPalette> = {
  light: {
    surface: '#ffffff',
    textPrimary: 'rgba(0, 0, 0, 0.9)',
    textSecondary: 'rgba(0, 0, 0, 0.6)',
    border: 'rgba(0, 0, 0, 0.08)',
    link: '#0a66c2',
    mediaBg: '#f3f2ef',
  },
  dark: {
    surface: '#1b1f23',
    textPrimary: 'rgba(255, 255, 255, 0.9)',
    textSecondary: 'rgba(255, 255, 255, 0.6)',
    border: 'rgba(255, 255, 255, 0.13)',
    link: '#70b5f9',
    mediaBg: '#000000',
  },
};

export const BLUESKY_PALETTE: Record<
  PreviewTheme,
  { backgroundColor: string; color: string; borderColor: string }
> = {
  light: {
    backgroundColor: '#ffffff',
    color: '#111820',
    borderColor: '#d4dbe2',
  },
  dark: {
    backgroundColor: '#161e27',
    color: '#f1f3f5',
    borderColor: '#2e4052',
  },
};

export const MASTODON_PALETTE: Record<
  PreviewTheme,
  { backgroundColor: string; color: string; borderColor: string }
> = {
  light: {
    backgroundColor: '#ffffff',
    color: '#000000',
    borderColor: '#d9e1e8',
  },
  dark: {
    backgroundColor: '#191b22',
    color: '#ffffff',
    borderColor: '#393f4f',
  },
};

export const GOOGLE_BUSINESS_PALETTE: Record<
  PreviewTheme,
  {
    surface: string;
    textPrimary: string;
    textSecondary: string;
    link: string;
    mediaBg: string;
    buttonBorder: string;
  }
> = {
  light: {
    surface: '#ffffff',
    textPrimary: '#202124',
    textSecondary: '#5f6368',
    link: '#1a73e8',
    mediaBg: '#f1f3f4',
    buttonBorder: '#dadce0',
  },
  dark: {
    surface: '#202124',
    textPrimary: '#e8eaed',
    textSecondary: '#9aa0a6',
    link: '#8ab4f8',
    mediaBg: '#303134',
    buttonBorder: '#5f6368',
  },
};

export const FACEBOOK_PALETTE: Record<
  PreviewTheme,
  {
    surface: string;
    text: string;
    textSecondary: string;
    divider: string;
    link: string;
    mediaBg: string;
    bubble: string;
    railBackground: string;
  }
> = {
  light: {
    surface: '#ffffff',
    text: '#050505',
    textSecondary: '#65676b',
    divider: '#ced0d4',
    link: '#216fdb',
    mediaBg: '#f0f2f5',
    bubble: '#f0f2f5',
    railBackground: '#e4e6eb',
  },
  dark: {
    surface: '#242526',
    text: '#e4e6eb',
    textSecondary: '#b0b3b8',
    divider: '#3e4042',
    link: '#4599ff',
    mediaBg: '#18191a',
    bubble: '#3a3b3c',
    railBackground: 'rgba(255, 255, 255, 0.1)',
  },
};

export const INSTAGRAM_PALETTE: Record<
  PreviewTheme,
  {
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    link: string;
    mediaBg: string;
    dotIdle: string;
    railBackground: string;
  }
> = {
  light: {
    surface: '#ffffff',
    text: '#0c1014',
    textSecondary: '#6a717a',
    border: '#dbdfe4',
    link: '#00376b',
    mediaBg: '#f3f5f7',
    dotIdle: '#a8a8a8',
    railBackground: '#f3f5f7',
  },
  dark: {
    surface: '#0c1014',
    text: '#f8f9f9',
    textSecondary: '#a2aab4',
    border: '#2b3036',
    link: '#e0f1ff',
    mediaBg: '#25292e',
    dotIdle: '#4f5660',
    railBackground: '#25292e',
  },
};

export const THREADS_PALETTE: Record<
  PreviewTheme,
  {
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    connector: string;
    link: string;
    mediaBg: string;
    action: string;
  }
> = {
  light: {
    surface: '#ffffff',
    text: '#000000',
    textSecondary: '#999999',
    border: 'rgba(0, 0, 0, 0.15)',
    connector: 'rgba(0, 0, 0, 0.15)',
    link: '#0095f6',
    mediaBg: '#f5f5f5',
    action: '#424242',
  },
  dark: {
    surface: '#181818',
    text: '#f3f5f7',
    textSecondary: '#777777',
    border: 'rgba(243, 245, 247, 0.2)',
    connector: '#2d2d2d',
    link: '#18a3fe',
    mediaBg: '#1e1e1e',
    action: '#cccccc',
  },
};

export const TIKTOK_PALETTE: Record<
  PreviewTheme,
  {
    surface: string;
    text: string;
    textSecondary: string;
    railBackground: string;
  }
> = {
  light: {
    surface: '#ffffff',
    text: '#161823',
    textSecondary: 'rgba(22, 24, 35, 0.75)',
    railBackground: 'rgba(22, 24, 35, 0.06)',
  },
  dark: {
    surface: '#000000',
    text: '#f6f6f6',
    textSecondary: 'rgba(255, 255, 255, 0.88)',
    railBackground: 'rgba(255, 255, 255, 0.13)',
  },
};

export const YOUTUBE_PALETTE: Record<
  PreviewTheme,
  {
    surface: string;
    text: string;
    textSecondary: string;
    pill: string;
    subscribeBg: string;
    subscribeText: string;
    link: string;
  }
> = {
  light: {
    surface: '#ffffff',
    text: '#0f0f0f',
    textSecondary: '#606060',
    pill: 'rgba(0, 0, 0, 0.05)',
    subscribeBg: '#0f0f0f',
    subscribeText: '#f1f1f1',
    link: '#065fd4',
  },
  dark: {
    surface: '#0f0f0f',
    text: '#f1f1f1',
    textSecondary: '#aaaaaa',
    pill: 'rgba(255, 255, 255, 0.1)',
    subscribeBg: '#f1f1f1',
    subscribeText: '#0f0f0f',
    link: '#3ea6ff',
  },
};

export const PINTEREST_PALETTE: Record<
  PreviewTheme,
  {
    surface: string;
    card: string;
    text: string;
    textSubtle: string;
    link: string;
    secondaryButton: string;
    mediaBg: string;
    shadow: string;
  }
> = {
  light: {
    surface: '#ffffff',
    card: '#ffffff',
    text: '#000000',
    textSubtle: '#636361',
    link: '#215d82',
    secondaryButton: '#e8e7e1',
    mediaBg: '#e8e7e1',
    shadow: '0 1px 20px 0 rgba(0, 0, 0, 0.1)',
  },
  dark: {
    surface: '#000000',
    card: '#2e2e2d',
    text: '#ffffff',
    textSubtle: '#969292',
    link: '#c5eaf7',
    secondaryButton: '#757570',
    mediaBg: '#2e2e2d',
    shadow: 'none',
  },
};

export const TELEGRAM_PALETTE: Record<
  PreviewTheme,
  {
    chat: string;
    header: string;
    bubble: string;
    text: string;
    textSecondary: string;
    accent: string;
    link: string;
    divider: string;
  }
> = {
  light: {
    chat: 'linear-gradient(160deg, #dbddbb 0%, #6ba587 35%, #d5d88d 70%, #88b884 100%)',
    header: '#ffffff',
    bubble: '#ffffff',
    text: '#000000',
    textSecondary: '#a0acb6',
    accent: '#3390ec',
    link: '#3390ec',
    divider: '#dadce0',
  },
  dark: {
    chat: '#0e1621',
    header: '#17212b',
    bubble: '#182533',
    text: '#f5f5f5',
    textSecondary: '#6d7f8f',
    accent: '#71baf9',
    link: '#6ab3f3',
    divider: '#0b131b',
  },
};

export const DISCORD_PALETTE: Record<
  PreviewTheme,
  {
    surface: string;
    text: string;
    name: string;
    meta: string;
    link: string;
    mediaBg: string;
  }
> = {
  light: {
    surface: '#ffffff',
    text: '#313338',
    name: '#060607',
    meta: '#5c5e66',
    link: '#006ce7',
    mediaBg: '#f2f3f5',
  },
  dark: {
    surface: '#313338',
    text: '#dbdee1',
    name: '#f2f3f5',
    meta: '#949ba4',
    link: '#00a8fc',
    mediaBg: '#2b2d31',
  },
};

export const isVertical = (type: string) => type === 'reel' || type === 'story';

const THREADS_APP_DARK = '#101010';

export const threadsSurface: PreviewSurface = ({ size, theme }) =>
  theme === 'dark' && size === 'sm'
    ? THREADS_APP_DARK
    : THREADS_PALETTE[theme].surface;

const BLACK = '#000000';

export const PREVIEW_SURFACES: Record<PreviewPlatform, PreviewSurface> = {
  [PreviewPlatform.X]: ({ theme }) => X_PALETTE[theme].surface,
  [PreviewPlatform.LINKEDIN]: ({ theme }) => LINKEDIN_PALETTE[theme].surface,
  [PreviewPlatform.BLUESKY]: ({ theme }) =>
    BLUESKY_PALETTE[theme].backgroundColor,
  [PreviewPlatform.MASTODON]: ({ theme }) =>
    MASTODON_PALETTE[theme].backgroundColor,
  [PreviewPlatform.GOOGLE_BUSINESS]: ({ theme }) =>
    GOOGLE_BUSINESS_PALETTE[theme].surface,
  [PreviewPlatform.FACEBOOK]: ({ post, size, theme }) =>
    isVertical(post.format) && size === 'sm'
      ? BLACK
      : FACEBOOK_PALETTE[theme].surface,
  [PreviewPlatform.INSTAGRAM]: ({ post, size, theme }) =>
    isVertical(post.format) && size === 'sm'
      ? BLACK
      : INSTAGRAM_PALETTE[theme].surface,
  [PreviewPlatform.THREADS]: threadsSurface,
  [PreviewPlatform.TIKTOK]: ({ size, theme }) =>
    size === 'sm' ? BLACK : TIKTOK_PALETTE[theme].surface,
  [PreviewPlatform.YOUTUBE]: ({ post, size, theme }) =>
    post.format === 'short' && size === 'sm'
      ? BLACK
      : YOUTUBE_PALETTE[theme].surface,
  [PreviewPlatform.PINTEREST]: ({ theme }) => PINTEREST_PALETTE[theme].surface,
  [PreviewPlatform.TELEGRAM]: ({ theme }) => TELEGRAM_PALETTE[theme].header,
  [PreviewPlatform.DISCORD]: ({ theme }) => DISCORD_PALETTE[theme].surface,
};

export function previewSurface({
  post,
  size,
  theme,
}: {
  post: Pick<PreviewPost, 'platform' | 'format'>;
  size: PreviewSize;
  theme: PreviewTheme;
}) {
  return PREVIEW_SURFACES[post.platform]({ post, size, theme });
}
