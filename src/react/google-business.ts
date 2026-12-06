import { createElement } from 'react';

import { googleBusinessPreview } from '../networks/google-business';
import type { NetworkPost } from '../preview-types';
import {
  NetworkPreview,
  type NetworkPostPreviewProps,
} from './network-preview';

export type { NetworkPostPreviewProps as GoogleBusinessPreviewProps } from './network-preview';

export function GoogleBusinessPreview(props: NetworkPostPreviewProps) {
  return createElement(NetworkPreview<NetworkPost>, {
    ...props,
    network: googleBusinessPreview,
  });
}
