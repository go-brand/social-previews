import { createElement } from 'react';

import { linkedInPreview } from '../networks/linkedin';
import type { NetworkPost } from '../preview-types';
import {
  NetworkPreview,
  type NetworkPostPreviewProps,
} from './network-preview';

export type { NetworkPostPreviewProps as LinkedInPreviewProps } from './network-preview';

export function LinkedInPreview(props: NetworkPostPreviewProps) {
  return createElement(NetworkPreview<NetworkPost>, {
    ...props,
    network: linkedInPreview,
  });
}
