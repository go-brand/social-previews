import type { Html } from '#jsx/jsx-runtime';

import { cn } from './cn';
import { resetFoldToggles } from './fold-toggle';
import { isPreviewPlatform } from './platforms';
import { PREVIEW_FONTS } from './preview-fonts';
import type {
  PreviewPost,
  PreviewProps,
  PreviewRenderOptions,
  PreviewTheme,
} from './preview-types';

type PreviewComponent = (props: PreviewProps) => Html;

const FRAME_COLOR: Record<PreviewTheme, string> = {
  light: '#e4e4e7',
  dark: '#3f3f46',
};

export function renderPreview(
  Preview: PreviewComponent,
  post: PreviewPost,
  { size, theme, framed = true }: PreviewRenderOptions
) {
  resetFoldToggles();
  const body = (
    <div
      className={cn('flex grow flex-col', !framed && 'unframed')}
      style={{
        '--preview-frame': FRAME_COLOR[theme],
        fontFamily: isPreviewPlatform(post.platform)
          ? PREVIEW_FONTS[post.platform]
          : undefined,
      }}
    >
      <Preview post={post} size={size} theme={theme} />
    </div>
  );
  return body.value;
}
