import { createElement } from 'react';

import { instagramPreview } from '../networks/instagram';
import type { NetworkPost } from '../preview-types';
import {
  NetworkPreview,
  type NetworkPostPreviewProps,
} from './network-preview';

export type { NetworkPostPreviewProps as InstagramPreviewProps } from './network-preview';

export function InstagramPreview(props: NetworkPostPreviewProps) {
  return createElement(NetworkPreview<NetworkPost>, {
    ...props,
    network: instagramPreview,
  });
}
