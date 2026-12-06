import { describe, expect, test } from 'vitest';

import { renderBlueskyPreview } from './bluesky';
import type { NetworkPost } from '../preview-types';

const post: NetworkPost = {
  format: 'post',
  author: { name: 'River', handle: 'river.example' },
  text: 'First post\nNew line',
  media: [
    {
      id: 'image',
      kind: 'image',
      url: 'https://media.example/image.jpg',
      alt: 'A river at sunrise',
    },
  ],
  replies: [
    {
      id: 'second',
      text: 'Reply',
      media: [
        {
          id: 'video',
          kind: 'video',
          url: 'https://media.example/video.mp4',
          alt: 'Flowing water',
        },
      ],
    },
  ],
};

describe('Bluesky preview', () => {
  test('renders every thread item with author and native media accessibility descriptions', () => {
    const html = renderBlueskyPreview(post, { size: 'lg', theme: 'light' });
    expect(html).toContain('River');
    expect(html).toContain('@river.example');
    expect(html).toContain('First post\nNew line');
    expect(html).toContain('Reply');
    expect(html).toContain('alt="A river at sunrise"');
    expect(html).toContain('aria-label="Flowing water"');
    expect(html).toMatch(/<video[^>]* controls[ >]/);
    expect(html).not.toContain('<strong');
  });
});
