import { createElement } from 'react';

import { pinterestPreview } from '../networks/pinterest';
import type { NetworkPost } from '../preview-types';
import {
  NetworkPreview,
  type NetworkPostPreviewProps,
} from './network-preview';

export type { NetworkPostPreviewProps as PinterestPreviewProps } from './network-preview';

export function PinterestPreview(props: NetworkPostPreviewProps) {
  return createElement(NetworkPreview<NetworkPost>, {
    ...props,
    network: pinterestPreview,
  });
}
