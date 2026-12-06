import { createElement } from 'react';

import { tikTokPreview } from '../networks/tiktok';
import type { NetworkPost } from '../preview-types';
import {
  NetworkPreview,
  type NetworkPostPreviewProps,
} from './network-preview';

export type { NetworkPostPreviewProps as TikTokPreviewProps } from './network-preview';

export function TikTokPreview(props: NetworkPostPreviewProps) {
  return createElement(NetworkPreview<NetworkPost>, {
    ...props,
    network: tikTokPreview,
  });
}
