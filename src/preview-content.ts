import type { PreviewEntry, PreviewPost } from './preview-types';

export function postEntries(post: PreviewPost) {
  const entries: readonly PreviewEntry[] = [
    { id: 'post', text: post.text, media: post.media },
    ...(post.replies ?? []),
  ];
  return entries;
}

export function handleOf(username: string | null | undefined) {
  return username?.replace(/^@/, '') || undefined;
}
