import { PreviewPlatform } from './platforms';

const SYSTEM_UI =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
const EMOJI = '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji"';

export const PREVIEW_FONTS: Record<PreviewPlatform, string> = {
  [PreviewPlatform.X]: `TwitterChirp, ${SYSTEM_UI}, ${EMOJI}`,
  [PreviewPlatform.INSTAGRAM]: `${SYSTEM_UI}, ${EMOJI}`,
  [PreviewPlatform.FACEBOOK]: `"Segoe UI Historic", ${SYSTEM_UI}, ${EMOJI}`,
  [PreviewPlatform.LINKEDIN]: `-apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Fira Sans", Ubuntu, Oxygen, "Oxygen Sans", Cantarell, "Droid Sans", ${EMOJI}, "Lucida Grande", Helvetica, Arial, sans-serif`,
  [PreviewPlatform.TIKTOK]: `TikTokFont, "TikTok Sans", Arial, Tahoma, PingFangSC, sans-serif, ${EMOJI}`,
  [PreviewPlatform.YOUTUBE]: `"YouTube Sans", Roboto, Arial, sans-serif, ${EMOJI}`,
  [PreviewPlatform.THREADS]: `${SYSTEM_UI}, ${EMOJI}`,
  [PreviewPlatform.BLUESKY]: `InterVariable, Inter, system-ui, ${SYSTEM_UI}, ${EMOJI}`,
  [PreviewPlatform.PINTEREST]: `-apple-system, system-ui, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", Helvetica, Arial, sans-serif, ${EMOJI}`,
  [PreviewPlatform.MASTODON]: `mastodon-font-sans-serif, Roboto, ${SYSTEM_UI}, ${EMOJI}`,
  [PreviewPlatform.GOOGLE_BUSINESS]: `"Google Sans", Roboto, Arial, sans-serif, ${EMOJI}`,
  [PreviewPlatform.TELEGRAM]: `${SYSTEM_UI}, ${EMOJI}`,
  [PreviewPlatform.DISCORD]: `"gg sans", "Noto Sans", "Helvetica Neue", Helvetica, Arial, sans-serif, ${EMOJI}`,
};
