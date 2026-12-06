import {
  ArrowDown01Icon,
  ArrowLeft01Icon,
  BubbleChatIcon,
  FavouriteIcon,
  MoreHorizontalIcon,
  Share08Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import { cn } from './cn';

import { PreviewContainer } from './preview-container';
import { PINTEREST_PALETTE as PALETTE } from './preview-palettes';
import {
  MediaPlaceholder,
  PreviewAvatar,
  PreviewMediaElement,
} from './preview-media';
import type { PreviewMedia, PreviewProps, PreviewTheme } from './preview-types';
import { FoldedText } from './text-render';

const PINTEREST_RED = '#e60023';

function linkDomain(link: string | undefined) {
  if (!link) return undefined;
  try {
    return new URL(link).hostname.replace(/^www\./, '');
  } catch {
    return undefined;
  }
}

type Palette = (typeof PALETTE)[PreviewTheme];

function PinImage({
  media,
  palette,
}: {
  media: readonly PreviewMedia[];
  palette: Palette;
}) {
  const [first] = media;
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        aspectRatio:
          first?.width && first.height ? first.width / first.height : 2 / 3,
        backgroundColor: palette.mediaBg,
      }}
    >
      {first ? (
        <PreviewMediaElement media={first} />
      ) : (
        <MediaPlaceholder
          background={palette.mediaBg}
          color={palette.textSubtle}
        />
      )}
      {media.length > 1 && (
        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1">
          {media.map((m, index) => (
            <span
              key={m.id}
              className={cn(
                'size-2 rounded-full',
                index === 0 ? 'bg-white' : 'bg-white/50'
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function SaveButton() {
  return (
    <span
      className="flex h-12 items-center rounded-full px-4 text-base font-semibold text-white"
      style={{ backgroundColor: PINTEREST_RED }}
    >
      Save
    </span>
  );
}

function PinActions() {
  return (
    <div className="flex items-center gap-4">
      <HugeiconsIcon icon={FavouriteIcon} className="size-6" />
      <HugeiconsIcon icon={BubbleChatIcon} className="size-6" />
      <HugeiconsIcon icon={Share08Icon} className="size-6" />
      <HugeiconsIcon icon={MoreHorizontalIcon} className="size-6" />
    </div>
  );
}

function PinDetails({
  size,
  palette,
  name,
  avatarSrc,
  title,
  description,
  domain,
}: {
  size: PreviewProps['size'];
  palette: Palette;
  name: string;
  avatarSrc: string | null | undefined;
  title: string | undefined;
  description: string;
  domain: string | undefined;
}) {
  const large = size === 'lg';
  return (
    <div className="space-y-3">
      {domain && <p className="text-sm underline">{domain}</p>}
      {title && (
        <h3
          className={cn(
            'font-semibold break-words',
            large ? 'text-[28px] leading-9' : 'text-xl leading-7'
          )}
        >
          {title}
        </h3>
      )}
      {description.trim() && (
        <FoldedText
          className="text-base leading-6"
          linkColor={palette.link}
          maxChars={large ? 250 : 120}
          moreClassName="font-semibold"
          moreColor={palette.text}
          moreLabel="more"
          text={description}
        />
      )}
      <div className="flex items-center gap-3 pt-1">
        <PreviewAvatar
          className={large ? 'size-12' : 'size-8'}
          name={name}
          src={avatarSrc}
        />
        <span className="min-w-0 flex-1 truncate text-base font-semibold">
          {name}
        </span>
        {large && (
          <span
            className="rounded-full px-4 py-3 text-base font-semibold"
            style={{ backgroundColor: palette.secondaryButton }}
          >
            Follow
          </span>
        )}
      </div>
    </div>
  );
}

export function PinterestPreview({
  post,
  size,
  theme,
  className,
}: PreviewProps) {
  const palette = PALETTE[theme];
  const { author } = post;
  const options = post.options?.pinterest;
  const board = options?.board ?? 'Profile';

  const image = <PinImage media={post.media} palette={palette} />;
  const save = <SaveButton />;
  const actions = <PinActions />;
  const details = (
    <PinDetails
      avatarSrc={author.avatarUrl}
      description={post.text}
      domain={linkDomain(options?.link)}
      name={author.name ?? 'Your profile'}
      palette={palette}
      size={size}
      title={options?.title?.trim()}
    />
  );

  if (size === 'sm') {
    return (
      <PreviewContainer
        className={cn('max-w-[402px]', className)}
        style={{ backgroundColor: palette.surface, color: palette.text }}
      >
        <div className="relative overflow-hidden rounded-b-[32px]">
          {image}
          <span className="absolute top-3 left-3 flex size-10 items-center justify-center rounded-full bg-white text-black">
            <HugeiconsIcon icon={ArrowLeft01Icon} className="size-5" />
          </span>
        </div>
        <div className="flex items-center justify-between px-4 py-3">
          {actions}
          {save}
        </div>
        <div className="px-4 pb-6">{details}</div>
      </PreviewContainer>
    );
  }

  return (
    <PreviewContainer
      className={cn('max-w-[1016px] p-6', className)}
      style={{ backgroundColor: palette.surface, color: palette.text }}
    >
      <div
        className="grid grid-cols-2 overflow-hidden rounded-[32px]"
        style={{ backgroundColor: palette.card, boxShadow: palette.shadow }}
      >
        <div className="self-start overflow-hidden rounded-l-[32px]">
          {image}
        </div>
        <div className="min-w-0 space-y-6 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {actions}
            <div className="ml-auto flex items-center gap-2">
              <span className="flex items-center gap-1 text-base font-semibold">
                <span className="max-w-24 truncate">{board}</span>
                <HugeiconsIcon icon={ArrowDown01Icon} className="size-4" />
              </span>
              {save}
            </div>
          </div>
          {details}
        </div>
      </div>
    </PreviewContainer>
  );
}
