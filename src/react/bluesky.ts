import { createElement } from 'react';

import { blueskyPreview } from '../networks/bluesky';
import type { NetworkPost } from '../preview-types';
import {
  NetworkPreview,
  type NetworkPostPreviewProps,
} from './network-preview';

export type { NetworkPostPreviewProps as BlueskyPreviewProps } from './network-preview';

export function BlueskyPreview(props: NetworkPostPreviewProps) {
  return createElement(NetworkPreview<NetworkPost>, {
    ...props,
    network: blueskyPreview,
  });
}
