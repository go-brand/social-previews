export const PreviewPlatform = {
  X: 'x',
  INSTAGRAM: 'instagram',
  YOUTUBE: 'youtube',
  FACEBOOK: 'facebook',
  LINKEDIN: 'linkedin',
  TIKTOK: 'tiktok',
  THREADS: 'threads',
  BLUESKY: 'bluesky',
  PINTEREST: 'pinterest',
  GOOGLE_BUSINESS: 'google-business',
  MASTODON: 'mastodon',
  TELEGRAM: 'telegram',
  DISCORD: 'discord',
} as const;

export type PreviewPlatform =
  (typeof PreviewPlatform)[keyof typeof PreviewPlatform];

export const PREVIEW_PLATFORMS: ReadonlyArray<PreviewPlatform> =
  Object.values(PreviewPlatform);

export function isPreviewPlatform(value: string): value is PreviewPlatform {
  return PREVIEW_PLATFORMS.some((platform) => platform === value);
}
