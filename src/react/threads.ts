import { createElement } from 'react';

import { threadsPreview } from '../networks/threads';
import type { NetworkPost } from '../preview-types';
import {
  NetworkPreview,
  type NetworkPostPreviewProps,
} from './network-preview';

export type { NetworkPostPreviewProps as ThreadsPreviewProps } from './network-preview';

export function ThreadsPreview(props: NetworkPostPreviewProps) {
  return createElement(NetworkPreview<NetworkPost>, {
    ...props,
    network: threadsPreview,
  });
}
