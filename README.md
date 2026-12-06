# @gobrand/social-previews

Realistic previews of a social post on 13 networks: X, Instagram, TikTok,
YouTube, LinkedIn, Facebook, Threads, Bluesky, Pinterest, Mastodon, Google
Business Profile, Telegram and Discord.

Each preview renders inside its own shadow root with its own stylesheet, so
your site's CSS can't change it and its CSS can't leak into your site. One
shared stylesheet (about 6 KB gzipped) serves every preview on the page, and
all 13 networks together come to about 28 KB gzipped.

Built by [Postfast](https://post.fast), which uses these previews in its post
editor and its free [post mockup maker](https://post.fast/tools/post-mockup).

## Install

```bash
npm install @gobrand/social-previews
```

React 18.3 or newer is a peer dependency, also for the web component.

## React

```tsx
import { PostPreview } from '@gobrand/social-previews';

<PostPreview
  theme="light"
  size="lg"
  post={{
    platform: 'bluesky',
    format: 'post',
    author: { name: 'Juniper Yoga', handle: 'juniper.yoga' },
    text: 'Sunrise flow moves to 7am from Monday.',
    media: [],
  }}
/>;
```

Only need one network? Import it on its own and leave the other twelve out of
your bundle:

```tsx
import { XPostPreview } from '@gobrand/social-previews/x';
```

Entry points: `x`, `instagram`, `tiktok`, `youtube`, `linkedin`, `facebook`,
`threads`, `bluesky`, `pinterest`, `mastodon`, `google-business`, `telegram`,
`discord`.

## Any framework: `<post-preview>`

```js
import { definePostPreviewElement } from '@gobrand/social-previews/element';

definePostPreviewElement();

const preview = document.createElement('post-preview');
preview.setAttribute('theme', 'dark');
preview.setAttribute('size', 'sm');
preview.post = {
  platform: 'x',
  format: 'post',
  author: { name: 'Juniper Yoga', handle: 'juniperyoga' },
  text: 'Sunrise flow moves to 7am from Monday.',
  media: [],
};
document.body.append(preview);
```

Attributes: `theme` (`light` or `dark`), `size` (`sm` for phone width, `lg` for
desktop width) and `unframed` (drops the border and rounded corners). Set the
post through the `post` property.

## Props

| Prop        | Type                | Notes                                   |
| ----------- | ------------------- | --------------------------------------- |
| `post`      | `PreviewPost`       | Platform, format, author, text, media.  |
| `theme`     | `'light' \| 'dark'` |                                         |
| `size`      | `'sm' \| 'lg'`      | Phone or desktop layout.                |
| `framed`    | `boolean`           | Border and rounded corners. Default on. |
| `className` | `string`            | Applies to the host element only.       |
| `style`     | `CSSProperties`     | Applies to the host element only.       |

`previewSurface({ post, size, theme })` returns the background colour each
network shows behind a post, for the area around the preview.

### `PreviewPost`

- `platform`: one of `PREVIEW_PLATFORMS`.
- `format`: `post`, `reel`, `story`, `short` or `article`.
- `author`: `name`, `handle`, `avatarUrl`, `verified`.
- `text`: the caption or post body.
- `media`: `{ id, kind: 'image' | 'video', url, alt, width, height }[]`.
- `replies`: more entries for a thread, each `{ id, text, media }`.
- `options`: `firstComment`, `youtube` (`title`, `thumbnail`, `privacy`),
  `pinterest` (`title`, `link`, `board`), `googleBusiness` (`callToAction`).

## Fonts

Previews use each network's own font stack and fall back to the system font.
No font files are downloaded. Where a network's font is proprietary (X's
Chirp, for example), the preview uses it only if it is already installed.

## Server rendering

The shadow root is created in the browser, so a server render outputs an empty
host element and the preview appears after hydration.

## Contributing

The package is developed inside Postfast's codebase and its source is mirrored
to [go-brand/social-previews](https://github.com/go-brand/social-previews) with
each release. Issues and pull requests are welcome there.

## License

MIT
