import { memo, type ComponentType } from 'react';

import { PreviewBody } from './preview-body';
import type { PostPreviewProps, PreviewProps } from './preview-types';
import { ShadowSurface } from './shadow-surface';

export function isolatedPreview(Preview: ComponentType<PreviewProps>) {
  function IsolatedPreview({
    post,
    size,
    theme,
    framed = true,
    className,
    style,
  }: PostPreviewProps) {
    return (
      <ShadowSurface className={className} style={style}>
        <PreviewBody
          Preview={Preview}
          framed={framed}
          post={post}
          size={size}
          theme={theme}
        />
      </ShadowSurface>
    );
  }
  return memo(IsolatedPreview);
}
