import type { ComponentType, CSSProperties } from 'react';

import { isPreviewPlatform } from './platforms';
import { PREVIEW_FONTS } from './preview-fonts';
import type { PreviewProps, PreviewTheme } from './preview-types';

const FRAME_COLOR: Record<PreviewTheme, string> = {
  light: '#e4e4e7',
  dark: '#3f3f46',
};

const UNFRAMED = 'max-w-none grow rounded-none border-0';

export function PreviewBody({
  Preview,
  post,
  size,
  theme,
  framed,
}: Omit<PreviewProps, 'className'> & {
  Preview: ComponentType<PreviewProps>;
  framed: boolean;
}) {
  const style: CSSProperties & Record<'--preview-frame', string> = {
    '--preview-frame': FRAME_COLOR[theme],
    fontFamily: isPreviewPlatform(post.platform)
      ? PREVIEW_FONTS[post.platform]
      : undefined,
  };
  return (
    <div className="flex grow flex-col" style={style}>
      <Preview
        className={framed ? undefined : UNFRAMED}
        post={post}
        size={size}
        theme={theme}
      />
    </div>
  );
}
