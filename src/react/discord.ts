import { createElement } from 'react';

import { discordPreview } from '../networks/discord';
import type { NetworkPost } from '../preview-types';
import {
  NetworkPreview,
  type NetworkPostPreviewProps,
} from './network-preview';

export type { NetworkPostPreviewProps as DiscordPreviewProps } from './network-preview';

export function DiscordPreview(props: NetworkPostPreviewProps) {
  return createElement(NetworkPreview<NetworkPost>, {
    ...props,
    network: discordPreview,
  });
}
