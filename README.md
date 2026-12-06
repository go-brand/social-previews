# @gobrand/social-previews

[![npm version](https://img.shields.io/npm/v/@gobrand/social-previews.svg)](https://www.npmjs.com/package/@gobrand/social-previews)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**Pixel-accurate social media post previews for 13 networks, in 7–14 KB per network.** Render how a post will look on X, Instagram, TikTok, YouTube, LinkedIn, Facebook, Threads, Bluesky, Pinterest, Mastodon, Google Business Profile, Telegram and Discord: in React, as a web component, or as plain HTML from any server.

Built by [Postfast](https://post.fast), which uses these previews in its post editor and its free [post mockup maker](https://post.fast/tools/post-mockup).

- **Import one network, ship one network.** `@gobrand/social-previews/instagram` brings Instagram's markup and Instagram's stylesheet, nothing else. 7.4–14.1 KB gzipped per network, including its CSS and the DOM code that mounts it.
- **No runtime dependencies.** No React, no CSS-in-JS, no class-merging library. The renderer turns a post into an HTML string; React is an optional adapter.
- **Isolated with shadow DOM.** Each preview renders in its own shadow root, so your site's CSS can't break it and its CSS can't leak into your site. A network's stylesheet is parsed once and shared by every preview of that network on the page.
- **Zero JavaScript to interact.** "Show more" captions and threads expand with CSS alone, and work in server-rendered HTML before any script loads.
- **Server rendering built in.** `shadowHtml` returns [declarative shadow DOM](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template#shadowrootmode), so previews arrive fully styled in the first HTML response from Node, Bun, Deno or Cloudflare Workers.
- **Fast updates.** Re-rendering patches the existing shadow DOM in place: images aren't reloaded, and an expanded caption stays expanded while the text changes.
- **Realistic by default.** Each network's own fonts, colours, light and dark themes, phone and desktop widths, carousels, reels, stories, shorts, threads, first comments, link cards and media grids.

## Install

```bash
npm install @gobrand/social-previews
```

## Quick start

```ts
import { mountPreview } from '@gobrand/social-previews';
import { instagramPreview } from '@gobrand/social-previews/instagram';

mountPreview(
  document.querySelector('#preview')!,
  instagramPreview,
  {
    format: 'post',
    author: { name: 'Juniper Yoga', handle: 'juniperyoga' },
    text: 'Sunrise flow moves to 7am from Monday. #yoga',
    media: [
      { id: '1', kind: 'image', url: '/studio.jpg', width: 1080, height: 1350 },
    ],
  },
  { size: 'sm', theme: 'light' }
);
```

Call `mountPreview` again with a changed post to update the preview in place.

Every network has its own entry point, and each exports one object with a `render` function and its `css`:

| Network                 | Import                                     | Export                  |
| ----------------------- | ------------------------------------------ | ----------------------- |
| X (Twitter)             | `@gobrand/social-previews/x`               | `xPreview`              |
| Instagram               | `@gobrand/social-previews/instagram`       | `instagramPreview`      |
| TikTok                  | `@gobrand/social-previews/tiktok`          | `tikTokPreview`         |
| YouTube                 | `@gobrand/social-previews/youtube`         | `youTubePreview`        |
| LinkedIn                | `@gobrand/social-previews/linkedin`        | `linkedInPreview`       |
| Facebook                | `@gobrand/social-previews/facebook`        | `facebookPreview`       |
| Threads                 | `@gobrand/social-previews/threads`         | `threadsPreview`        |
| Bluesky                 | `@gobrand/social-previews/bluesky`         | `blueskyPreview`        |
| Pinterest               | `@gobrand/social-previews/pinterest`       | `pinterestPreview`      |
| Mastodon                | `@gobrand/social-previews/mastodon`        | `mastodonPreview`       |
| Google Business Profile | `@gobrand/social-previews/google-business` | `googleBusinessPreview` |
| Telegram                | `@gobrand/social-previews/telegram`        | `telegramPreview`       |
| Discord                 | `@gobrand/social-previews/discord`         | `discordPreview`        |

## React

```tsx
import { NetworkPreview } from '@gobrand/social-previews/react';
import { xPreview } from '@gobrand/social-previews/x';

export function TweetPreview({ text }: { text: string }) {
  return (
    <NetworkPreview
      network={xPreview}
      size="lg"
      theme="dark"
      post={{
        format: 'post',
        author: { name: 'Juniper Yoga', handle: 'juniperyoga', verified: true },
        text,
        media: [],
      }}
    />
  );
}
```

React 18.3 or newer. `className` and `style` apply to the host element.

## Web component (Vue, Svelte, Angular, plain HTML)

```js
import { definePreviewElement } from '@gobrand/social-previews/element';
import { youTubePreview } from '@gobrand/social-previews/youtube';

definePreviewElement('youtube-preview', youTubePreview);

const preview = document.createElement('youtube-preview');
preview.setAttribute('theme', 'dark');
preview.post = {
  format: 'short',
  author: { name: 'Juniper Yoga', handle: 'juniperyoga' },
  text: 'Three stretches for desk days',
  media: [
    {
      id: '1',
      kind: 'video',
      url: '/stretches.mp4',
      width: 1080,
      height: 1920,
    },
  ],
};
document.body.appendChild(preview);
```

Attributes: `theme` (`light` or `dark`), `size` (`sm` for phone width, `lg` for desktop width) and `unframed` (no border or rounded corners). Set the post through the `post` property.

## Server rendering

```ts
import { shadowHtml } from '@gobrand/social-previews';
import { linkedInPreview } from '@gobrand/social-previews/linkedin';

const html = shadowHtml(linkedInPreview, post, { size: 'lg', theme: 'light' });
```

The result is a `<div>` with a declarative shadow root and the network's stylesheet inside, ready to put in any HTML response. It needs no JavaScript in the browser. To update it later, call `mountPreview` on that `<div>`: it reuses the shadow root.

## Every network at once

A page where the network can change, such as a post editor, can import all 13 under one entry. It weighs 26 KB gzipped, less than the 30 KB of importing all 13 separately, because the networks share one stylesheet:

```tsx
import { postPreview } from '@gobrand/social-previews';
import { PostPreview } from '@gobrand/social-previews/react';
import { definePostPreviewElement } from '@gobrand/social-previews/element';

<PostPreview post={{ platform: 'threads', ...post }} size="sm" theme="light" />;
```

`postPreview` takes a `platform` on the post and works with `mountPreview`, `shadowHtml`, `NetworkPreview` and `definePreviewElement`. `definePostPreviewElement()` registers `<post-preview>`.

## API

| Function                                     | Returns                                                   |
| -------------------------------------------- | --------------------------------------------------------- |
| `network.render(post, options)`              | The preview's HTML as a string, without its stylesheet.   |
| `shadowHtml(network, post, options)`         | HTML with a declarative shadow root and the stylesheet.   |
| `mountPreview(host, network, post, options)` | Renders into `host`'s shadow root, creating it if needed. |
| `definePreviewElement(tagName, network)`     | Registers a custom element for one network.               |
| `previewSurface({ post, size, theme })`      | The colour each network shows behind a post.              |

`options` is `{ size: 'sm' | 'lg', theme: 'light' | 'dark', framed?: boolean }`. `framed` defaults to `true`.

### The post

- `format`: `post`, `reel`, `story`, `short` or `article`.
- `author`: `name`, `handle`, `avatarUrl`, `verified`. A missing or broken avatar falls back to a neutral placeholder.
- `text`: the caption or post body. Hashtags, mentions and links are highlighted the way each network does it.
- `media`: `{ id, kind: 'image' | 'video', url, alt, width, height }[]`.
- `replies`: more entries for a thread, each `{ id, text, media }`.
- `options`: `firstComment`, `youtube` (`title`, `thumbnail`, `privacy`), `pinterest` (`title`, `link`, `board`), `googleBusiness` (`callToAction`).

## Fonts

Previews use each network's own font stack and fall back to the system font. No font files are downloaded. Where a network's font is proprietary (X's Chirp, for example), the preview uses it only if it is already installed.

## FAQ

**How do I preview a tweet or an Instagram post before publishing it?**
Render the draft with that network's preview, for example `mountPreview(element, xPreview, post, { size: 'lg', theme: 'light' })`. It updates as the user types.

**Does it work without React?**
Yes. The core is plain TypeScript that returns HTML strings, and `definePreviewElement` gives you a web component for any framework. React is an optional peer dependency used only by `@gobrand/social-previews/react`.

**Will my site's CSS break the previews?**
No. Each preview lives in a shadow root, which page styles can't reach, and the preview's styles can't leak out.

**Can I render previews on the server or in an email-like static page?**
On the server, yes: `shadowHtml` returns complete HTML with declarative shadow DOM, which Chrome, Edge, Safari and Firefox render without JavaScript. Email clients don't support shadow DOM.

**How big is it?**
Minified and gzipped, including the stylesheet and the mounting code: Google Business Profile 7.4 KB, Discord 7.7 KB, Telegram 8.3 KB, Bluesky 8.9 KB, Threads and Mastodon 9.2 KB, LinkedIn 9.7 KB, Pinterest 10.1 KB, TikTok 11.5 KB, X 11.6 KB, Instagram 12.4 KB, Facebook 12.8 KB, YouTube 14.1 KB. All 13 together: 26.3 KB.

**Can I make social media mockups as images?**
Postfast's free [post mockup maker](https://post.fast/tools/post-mockup) uses this package to export a preview as a PNG.

## Contributing

The package is developed inside Postfast's codebase and its source is mirrored to [go-brand/social-previews](https://github.com/go-brand/social-previews) with each release. Issues and pull requests are welcome there.

## License

MIT © [Ruben Costa](https://x.com/PonziChad) / [Go Brand](https://gobrand.app)
