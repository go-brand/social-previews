import { createElement } from 'react';

import { mastodonPreview } from '../networks/mastodon';
import type { NetworkPost } from '../preview-types';
import {
  NetworkPreview,
  type NetworkPostPreviewProps,
} from './network-preview';

export type { NetworkPostPreviewProps as MastodonPreviewProps } from './network-preview';

export function MastodonPreview(props: NetworkPostPreviewProps) {
  return createElement(NetworkPreview<NetworkPost>, {
    ...props,
    network: mastodonPreview,
  });
}
