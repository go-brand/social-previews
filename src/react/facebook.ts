import { createElement } from 'react';

import { facebookPreview } from '../networks/facebook';
import type { NetworkPost } from '../preview-types';
import {
  NetworkPreview,
  type NetworkPostPreviewProps,
} from './network-preview';

export type { NetworkPostPreviewProps as FacebookPreviewProps } from './network-preview';

export function FacebookPreview(props: NetworkPostPreviewProps) {
  return createElement(NetworkPreview<NetworkPost>, {
    ...props,
    network: facebookPreview,
  });
}
