# @gobrand/social-previews

[![npm version](https://img.shields.io/npm/v/@gobrand/social-previews.svg)](https://www.npmjs.com/package/@gobrand/social-previews)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**Ultra-realistic social media post previews, 7–14 KB per network.** Show exactly how a post will look on X, Instagram, TikTok, YouTube, LinkedIn, Facebook, Threads, Bluesky, Pinterest, Mastodon, Google Business Profile, Telegram or Discord, in React, Vue, Svelte, Angular, plain HTML or straight from your server.

Built by [Postfast](https://post.fast), which uses these previews in its post editor and its free [post mockup maker](https://post.fast/tools/post-mockup).

- **One import per network.** `@gobrand/social-previews/react/instagram` ships Instagram's markup and Instagram's stylesheet and nothing else: 7.6–14.3 KB gzipped per network, all-in.
- **Looks like the real thing.** Each network's own fonts, colours, light and dark themes, phone and desktop layouts, carousels, reels, stories, shorts, threads, first comments, link cards and media grids. "Show more" folds captions where the network does.
- **No runtime dependencies.** No CSS-in-JS and no class-merging library. React is optional, and only the `/react` entries use it.
- **Can't be broken by your CSS.** Every preview renders in a shadow root: page styles can't reach it and its styles can't leak out. A network's stylesheet is parsed once and shared by every preview of that network on the page.
- **Zero JavaScript to interact.** Captions and threads expand with CSS alone, including in server-rendered HTML before any script loads.
- **Server rendering built in.** `shadowHtml` returns [declarative shadow DOM](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template#shadowrootmode): the preview arrives styled in the first HTML response from Node, Bun, Deno or Cloudflare Workers.
- **Fast updates.** Re-rendering patches the shadow DOM in place, so images don't reload and an expanded caption stays expanded while the text changes.

## Install

```bash
npm install @gobrand/social-previews
```

## Pick your import

Every network has three entry points. Import the one for your framework; each ships only that network.

| You use                     | Import                                       | You get                                                      |
| --------------------------- | -------------------------------------------- | ------------------------------------------------------------ |
| React                       | `@gobrand/social-previews/react/<network>`   | `<InstagramPreview />`, `<XPreview />`, …                    |
| Any framework or plain HTML | `@gobrand/social-previews/element/<network>` | `defineInstagramPreviewElement()` → `<instagram-preview>`    |
| No framework, or a server   | `@gobrand/social-previews/<network>`         | `instagramPreview`, used with `mountPreview` or `shadowHtml` |

`<network>` is one of:

| Network                 | `<network>`       | React component         | Custom element              |
| ----------------------- | ----------------- | ----------------------- | --------------------------- |
| X (Twitter)             | `x`               | `XPreview`              | `<x-preview>`               |
| Instagram               | `instagram`       | `InstagramPreview`      | `<instagram-preview>`       |
| TikTok                  | `tiktok`          | `TikTokPreview`         | `<tiktok-preview>`          |
| YouTube                 | `youtube`         | `YouTubePreview`        | `<youtube-preview>`         |
| LinkedIn                | `linkedin`        | `LinkedInPreview`       | `<linkedin-preview>`        |
| Facebook                | `facebook`        | `FacebookPreview`       | `<facebook-preview>`        |
| Threads                 | `threads`         | `ThreadsPreview`        | `<threads-preview>`         |
| Bluesky                 | `bluesky`         | `BlueskyPreview`        | `<bluesky-preview>`         |
| Pinterest               | `pinterest`       | `PinterestPreview`      | `<pinterest-preview>`       |
| Mastodon                | `mastodon`        | `MastodonPreview`       | `<mastodon-preview>`        |
| Google Business Profile | `google-business` | `GoogleBusinessPreview` | `<google-business-preview>` |
| Telegram                | `telegram`        | `TelegramPreview`       | `<telegram-preview>`        |
| Discord                 | `discord`         | `DiscordPreview`        | `<discord-preview>`         |

## React

```tsx
import { InstagramPreview } from '@gobrand/social-previews/react/instagram';

export function CaptionPreview({ caption }: { caption: string }) {
  return (
    <InstagramPreview
      size="sm"
      theme="light"
      post={{
        format: 'post',
        author: { name: 'Juniper Yoga', handle: 'juniperyoga' },
        text: caption,
        media: [
          {
            id: '1',
            kind: 'image',
            url: '/studio.jpg',
            width: 1080,
            height: 1350,
          },
        ],
      }}
    />
  );
}
```

React 18.3 or newer. Props: `post`, `size` (`'sm'` phone, `'lg'` desktop), `theme` (`'light'`, `'dark'`), `framed` (border and rounded corners, default `true`), and `className` and `style` for the host element.

## Web component: Vue, Svelte, Angular, plain HTML

```js
import { defineXPreviewElement } from '@gobrand/social-previews/element/x';

defineXPreviewElement();

const preview = document.createElement('x-preview');
preview.setAttribute('theme', 'dark');
preview.post = {
  format: 'post',
  author: { name: 'Juniper Yoga', handle: 'juniperyoga', verified: true },
  text: 'Sunrise flow moves to 7am from Monday.',
  media: [],
};
document.body.appendChild(preview);
```

Attributes: `theme` (`light` or `dark`), `size` (`sm` or `lg`) and `unframed`. Set the post through the `post` property. Pass a tag name to register it under another name: `defineXPreviewElement('tweet-card')`.

## No framework

```ts
import { mountPreview } from '@gobrand/social-previews';
import { linkedInPreview } from '@gobrand/social-previews/linkedin';

mountPreview(document.querySelector('#preview')!, linkedInPreview, post, {
  size: 'lg',
  theme: 'light',
});
```

Call `mountPreview` again with a changed post to update the preview in place.

## Server rendering

```ts
import { shadowHtml } from '@gobrand/social-previews';
import { threadsPreview } from '@gobrand/social-previews/threads';

const html = shadowHtml(threadsPreview, post, { size: 'sm', theme: 'dark' });
```

The result is a `<div>` holding a declarative shadow root with the network's stylesheet inside. It renders without JavaScript in Chrome, Edge, Safari and Firefox. To update it later in the browser, call `mountPreview` on that `<div>`: it reuses the shadow root.

## Any network on one page

A post editor that switches networks can take all 13 under one import. It weighs 26.3 KB gzipped, less than importing all 13 separately (30 KB), because the networks share one stylesheet. The post then carries a `platform`:

```tsx
import { PostPreview } from '@gobrand/social-previews/react';

<PostPreview post={{ platform: 'bluesky', ...post }} size="lg" theme="light" />;
```

Without React: `postPreview` from `@gobrand/social-previews` works with `mountPreview` and `shadowHtml`, and `definePostPreviewElement()` from `@gobrand/social-previews/element` registers `<post-preview>`.

## The post

```ts
interface NetworkPost {
  format: 'post' | 'reel' | 'story' | 'short' | 'article';
  author: {
    name?: string;
    handle?: string;
    avatarUrl?: string;
    verified?: boolean;
  };
  text: string;
  media: {
    id: string;
    kind: 'image' | 'video';
    url?: string;
    alt?: string;
    width?: number;
    height?: number;
  }[];
  replies?: { id: string; text: string; media: NetworkPost['media'] }[];
  options?: {
    firstComment?: string;
    youtube?: {
      title?: string;
      thumbnail?: NetworkPost['media'][number];
      privacy?: 'public' | 'unlisted' | 'private';
    };
    pinterest?: { title?: string; link?: string; board?: string };
    googleBusiness?: { callToAction?: string };
  };
}
```

`replies` render as a thread where the network has threads. A missing or broken `avatarUrl` falls back to a neutral placeholder. `previewSurface({ post, size, theme })` returns the background colour each network shows around a post.

## Fonts

Previews use each network's own font stack and fall back to the system font. No font files are downloaded. Where a network's font is proprietary (X's Chirp, for example), the preview uses it only if it is already installed.

## For coding agents

Install the Agent Skill with `npx skills add go-brand/social-previews`. It teaches agents which import to use for each framework, the post shape, and the rules that keep bundles small.

## FAQ

**How do I preview a tweet or an Instagram post before publishing it?**
Render the draft with that network's component, for example `<XPreview post={draft} size="lg" theme="light" />` in React, or `<x-preview>` anywhere else. It updates as the user types.

**Does it work without React?**
Yes. The core is plain TypeScript that returns HTML strings. The `/element/<network>` entries give you a web component for Vue, Svelte, Angular or plain HTML, and React is an optional peer dependency.

**Will my site's CSS break the previews?**
No. Each preview lives in a shadow root, which page styles can't reach, and the preview's styles can't leak out.

**Can I render previews on the server?**
Yes. `shadowHtml` returns complete HTML with declarative shadow DOM, which current browsers render without JavaScript.

**How big is it?**
Minified and gzipped, with its stylesheet and the code that mounts it, as a React component: Google Business Profile 7.6 KB, Discord 7.9 KB, Telegram 8.5 KB, Bluesky 9.0 KB, Threads and Mastodon 9.4 KB, LinkedIn 9.9 KB, Pinterest 10.3 KB, TikTok and X 11.8 KB, Instagram 12.6 KB, Facebook 13.1 KB, YouTube 14.3 KB. All 13 together: 26.3 KB.

**Can I export a mockup as an image?**
Postfast's free [post mockup maker](https://post.fast/tools/post-mockup) uses this package to export a preview as a PNG.

## Contributing

The package is developed inside Postfast's codebase, and its source is mirrored to [go-brand/social-previews](https://github.com/go-brand/social-previews) with each release. Issues and pull requests are welcome there.

## License

MIT © [Ruben Costa](https://x.com/PonziChad) / [Go Brand](https://gobrand.app)
