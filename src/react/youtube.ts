import { createElement } from 'react';

import { youTubePreview } from '../networks/youtube';
import type { NetworkPost } from '../preview-types';
import {
  NetworkPreview,
  type NetworkPostPreviewProps,
} from './network-preview';

export type { NetworkPostPreviewProps as YouTubePreviewProps } from './network-preview';

export function YouTubePreview(props: NetworkPostPreviewProps) {
  return createElement(NetworkPreview<NetworkPost>, {
    ...props,
    network: youTubePreview,
  });
}
