import { createElement } from 'react';

import { xPreview } from '../networks/x';
import type { NetworkPost } from '../preview-types';
import {
  NetworkPreview,
  type NetworkPostPreviewProps,
} from './network-preview';

export type { NetworkPostPreviewProps as XPreviewProps } from './network-preview';

export function XPreview(props: NetworkPostPreviewProps) {
  return createElement(NetworkPreview<NetworkPost>, {
    ...props,
    network: xPreview,
  });
}
