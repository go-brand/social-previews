import { createElement } from 'react';

import { postPreview } from '../post-preview';
import type { PreviewPost } from '../preview-types';
import { NetworkPreview, type PreviewHostProps } from './network-preview';

export {
  NetworkPreview,
  type NetworkPostPreviewProps,
  type NetworkPreviewProps,
  type PreviewHostProps,
} from './network-preview';

export interface PostPreviewProps extends PreviewHostProps {
  post: PreviewPost;
}

export function PostPreview(props: PostPreviewProps) {
  return createElement(NetworkPreview<PreviewPost>, {
    ...props,
    network: postPreview,
  });
}
