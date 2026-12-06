import { createElement } from 'react';

import { telegramPreview } from '../networks/telegram';
import type { NetworkPost } from '../preview-types';
import {
  NetworkPreview,
  type NetworkPostPreviewProps,
} from './network-preview';

export type { NetworkPostPreviewProps as TelegramPreviewProps } from './network-preview';

export function TelegramPreview(props: NetworkPostPreviewProps) {
  return createElement(NetworkPreview<NetworkPost>, {
    ...props,
    network: telegramPreview,
  });
}
