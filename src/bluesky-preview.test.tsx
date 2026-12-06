import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, test } from 'vitest';

import { BlueskyPreview } from './bluesky-preview';
import type { PreviewPost } from './preview-types';

const post: PreviewPost = {
  platform: 'bluesky',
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
    const html = renderToStaticMarkup(
      <BlueskyPreview post={post} size="lg" theme="light" />
    );
    expect(html).toContain('River');
    expect(html).toContain('@river.example');
    expect(html).toContain('First post\nNew line');
    expect(html).toContain('Reply');
    expect(html).toContain('alt="A river at sunrise"');
    expect(html).toContain('aria-label="Flowing water"');
    expect(html).toContain('controls=""');
    expect(html).not.toContain('<strong');
  });
});
