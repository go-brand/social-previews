---
name: social-previews
description: Use when showing how a social media post will look before it is published (a tweet preview, Instagram or TikTok mockup, LinkedIn or YouTube post preview) in React, Vue, Svelte, Angular, plain HTML or server-rendered pages. Covers @gobrand/social-previews' per-network imports for X, Instagram, TikTok, YouTube, LinkedIn, Facebook, Threads, Bluesky, Pinterest, Mastodon, Google Business Profile, Telegram and Discord.
---

# @gobrand/social-previews

Ultra-realistic social post previews for 13 networks, 7–14 KB gzipped per network, with no runtime dependencies. Each preview renders in a shadow root, so page CSS can't break it.

```bash
npm install @gobrand/social-previews
```

## Core rules

- **Import one network at a time.** Every network has its own entry; importing it ships only that network's code and stylesheet. Use the all-network entries only when the network can change at runtime (a post editor with a network picker).
- **Pick the entry for the framework:**
  - React: `import { InstagramPreview } from '@gobrand/social-previews/react/instagram'`
  - Vue, Svelte, Angular, plain HTML: `import { defineInstagramPreviewElement } from '@gobrand/social-previews/element/instagram'`, then use `<instagram-preview>`
  - No framework or server: `import { instagramPreview } from '@gobrand/social-previews/instagram'` with `mountPreview` or `shadowHtml` from `@gobrand/social-previews`
- **Network slugs:** `x`, `instagram`, `tiktok`, `youtube`, `linkedin`, `facebook`, `threads`, `bluesky`, `pinterest`, `mastodon`, `google-business`, `telegram`, `discord`. React components are `XPreview`, `InstagramPreview`, `TikTokPreview`, `YouTubePreview`, `LinkedInPreview`, `FacebookPreview`, `ThreadsPreview`, `BlueskyPreview`, `PinterestPreview`, `MastodonPreview`, `GoogleBusinessPreview`, `TelegramPreview`, `DiscordPreview`.
- **Per-network posts have no `platform`.** The entry decides the network. Only the all-network `PostPreview`, `postPreview` and `<post-preview>` take `post.platform`.
- **Don't style the inside.** Page CSS can't reach the preview. Size and place the host element with `className` or `style` (React) or CSS on the custom element; turn off the border with `framed={false}` or the `unframed` attribute.
- **Re-render freely.** Updates patch the shadow DOM in place, so images don't reload and an expanded caption stays expanded.

## Options

| Option   | Values                | Default | Meaning                             |
| -------- | --------------------- | ------- | ----------------------------------- |
| `size`   | `'sm'` \| `'lg'`      | none    | Phone width or desktop width layout |
| `theme`  | `'light'` \| `'dark'` | none    | The network's light or dark theme   |
| `framed` | `boolean`             | `true`  | Border and rounded corners          |

Custom elements take `size`, `theme` and `unframed` as attributes and the post as the `post` property.

## The post

```ts
{
  format: 'post' | 'reel' | 'story' | 'short' | 'article',
  author: { name?: string, handle?: string, avatarUrl?: string, verified?: boolean },
  text: string,
  media: { id: string, kind: 'image' | 'video', url?: string, alt?: string, width?: number, height?: number }[],
  replies?: { id: string, text: string, media: [] }[],
  options?: {
    firstComment?: string,
    youtube?: { title?: string, thumbnail?: Media, privacy?: 'public' | 'unlisted' | 'private' },
    pinterest?: { title?: string, link?: string, board?: string },
    googleBusiness?: { callToAction?: string },
  },
}
```

Give media its real `width` and `height` so the preview crops the way the network does. A YouTube short or TikTok without a video shows a placeholder.

## Examples

React, one network:

```tsx
import { XPreview } from '@gobrand/social-previews/react/x';

<XPreview
  size="lg"
  theme="dark"
  post={{
    format: 'post',
    author: { name: 'Ada', handle: 'ada' },
    text: draft,
    media: [],
  }}
/>;
```

Vue or any framework:

```ts
import { defineTikTokPreviewElement } from '@gobrand/social-previews/element/tiktok';

defineTikTokPreviewElement();
```

```html
<tiktok-preview theme="dark" size="sm" :post="post"></tiktok-preview>
```

Server rendering (Node, Bun, Deno, Workers):

```ts
import { shadowHtml } from '@gobrand/social-previews';
import { linkedInPreview } from '@gobrand/social-previews/linkedin';

const html = shadowHtml(linkedInPreview, post, { size: 'lg', theme: 'light' });
```

Any network, chosen at runtime (26 KB for all 13):

```tsx
import { PostPreview } from '@gobrand/social-previews/react';

<PostPreview post={{ platform: network, ...post }} size="sm" theme="light" />;
```

## Avoid

- Importing `@gobrand/social-previews/react` or `/element` for a single network: they carry all 13 networks. Use `/react/<network>` or `/element/<network>`.
- Reading or styling elements inside the preview from page code: they live in a shadow root.
- Passing `platform` to a per-network component.
