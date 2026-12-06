import { cn as mergeTailwind } from 'cnfast';
import { describe, expect, test } from 'vitest';

import { blueskyPreview } from './networks/bluesky';
import { discordPreview } from './networks/discord';
import { facebookPreview } from './networks/facebook';
import { googleBusinessPreview } from './networks/google-business';
import { instagramPreview } from './networks/instagram';
import { linkedInPreview } from './networks/linkedin';
import { mastodonPreview } from './networks/mastodon';
import { pinterestPreview } from './networks/pinterest';
import { telegramPreview } from './networks/telegram';
import { threadsPreview } from './networks/threads';
import { tikTokPreview } from './networks/tiktok';
import { xPreview } from './networks/x';
import { youTubePreview } from './networks/youtube';
import type { PreviewPlatform } from './platforms';
import { PREVIEW_PLATFORMS } from './platforms';
import type {
  NetworkPost,
  PreviewFormat,
  PreviewMedia,
  PreviewNetwork,
  PreviewRenderOptions,
  PreviewSize,
  PreviewTheme,
} from './preview-types';
import { PREVIEW_CSS } from './styles/preview-css.generated';

const image = (id: string, width: number, height: number) =>
  ({
    id,
    kind: 'image',
    url: `https://media.example/${id}.jpg`,
    width,
    height,
  }) satisfies PreviewMedia;

const MEDIA: PreviewMedia[][] = [
  [],
  [image('square', 1080, 1080)],
  [image('wide', 1920, 1080)],
  [image('a', 1080, 1080), image('b', 1080, 1350)],
  [1, 2, 3, 4, 5].map((n) => image(`grid${n}`, 1080, 1080)),
  [
    {
      id: 'clip',
      kind: 'video',
      url: 'https://media.example/clip.mp4',
      width: 1080,
      height: 1920,
    },
  ],
];
const FORMATS: PreviewFormat[] = ['post', 'reel', 'story', 'short', 'article'];
const TEXTS = ['', 'Hi #tag @you https://post.fast', 'Long text. '.repeat(80)];
const SIZES: PreviewSize[] = ['sm', 'lg'];
const THEMES: PreviewTheme[] = ['light', 'dark'];

function classLists(markup: string) {
  return [...markup.matchAll(/class="([^"]*)"/g)].map(([, list = '']) => list);
}

const NETWORKS: Record<PreviewPlatform, PreviewNetwork<NetworkPost>> = {
  bluesky: blueskyPreview,
  discord: discordPreview,
  facebook: facebookPreview,
  'google-business': googleBusinessPreview,
  instagram: instagramPreview,
  linkedin: linkedInPreview,
  mastodon: mastodonPreview,
  pinterest: pinterestPreview,
  telegram: telegramPreview,
  threads: threadsPreview,
  tiktok: tikTokPreview,
  x: xPreview,
  youtube: youTubePreview,
};

function* renderedVariants() {
  for (const platform of PREVIEW_PLATFORMS) {
    for (const format of FORMATS) {
      for (const media of MEDIA) {
        for (const text of TEXTS) {
          const post: NetworkPost = {
            format,
            author: { name: 'Jo', handle: 'jo', verified: true },
            text,
            media,
            replies: [{ id: 'reply', text: 'Reply', media: MEDIA[1] ?? [] }],
            options: {
              firstComment: 'First comment',
              youtube: { title: 'Title', thumbnail: image('thumb', 1280, 720) },
              pinterest: {
                title: 'Pin',
                link: 'https://post.fast',
                board: 'B',
              },
              googleBusiness: { callToAction: 'Book' },
            },
          };
          for (const size of SIZES) {
            for (const theme of THEMES) {
              for (const framed of [true, false]) {
                const options: PreviewRenderOptions = { size, theme, framed };
                yield {
                  platform,
                  markup: NETWORKS[platform].render(post, options),
                };
              }
            }
          }
        }
      }
    }
  }
}

function hasClassRule(css: string, className: string) {
  const selector = `.${className.replaceAll(/[^\w-]/g, (char) => `\\${char}`)}`;
  let index = css.indexOf(selector);
  while (index !== -1) {
    const next = css[index + selector.length] ?? '';
    if (!/[\w\\-]/.test(next)) return true;
    index = css.indexOf(selector, index + 1);
  }
  return false;
}

function asSet(list: string) {
  return [...new Set(list.split(/\s+/).filter(Boolean))].sort().join(' ');
}

describe('preview class lists', () => {
  test('never rely on Tailwind class merging to resolve a conflict', () => {
    const conflicts = new Map<string, string>();
    for (const { markup } of renderedVariants()) {
      for (const list of classLists(markup)) {
        const merged = asSet(mergeTailwind(list));
        if (merged !== asSet(list)) conflicts.set(list, merged);
      }
    }
    expect(Object.fromEntries(conflicts)).toEqual({});
  });

  test('each network stylesheet styles every class that network renders', () => {
    const rendered = new Map<PreviewPlatform, Set<string>>();
    for (const { platform, markup } of renderedVariants()) {
      const classes = rendered.get(platform) ?? new Set<string>();
      for (const list of classLists(markup)) {
        for (const className of list.split(/\s+/)) {
          if (className) classes.add(className);
        }
      }
      rendered.set(platform, classes);
    }
    const missing: Record<string, string[]> = {};
    for (const [platform, classes] of rendered) {
      const unstyled = [...classes].filter(
        (className) =>
          hasClassRule(PREVIEW_CSS, className) &&
          !hasClassRule(NETWORKS[platform].css, className)
      );
      if (unstyled.length > 0) missing[platform] = unstyled;
    }
    expect(missing).toEqual({});
  });
});
