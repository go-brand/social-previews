import { X_LIMITS } from '@acme/constants/platform-limits/x';
import { cn } from './cn';
import { Avatar } from './avatar';
import { sliceToXWeight, xWeightedLength } from '@acme/utils/x/weighted-length';
import {
  BarChartIcon,
  Bookmark01Icon,
  BubbleChatIcon,
  FavouriteIcon,
  MoreHorizontalIcon,
  RepeatIcon,
  Upload04Icon,
} from '@hugeicons/core-free-icons';
import { Icon, type IconSvgElement } from './icon';

import { TextRender } from './text-render';
import { foldToggle } from './fold-toggle';
import { PreviewContainer } from './preview-container';
import { X_PALETTE as PALETTE, type XPalette } from './preview-palettes';
import { postEntries } from './preview-content';
import type { PreviewEntry, PreviewMedia, PreviewProps } from './preview-types';

const X_BLUE = '#1d9bf0';

const X_WEIGHTED_LIMIT = X_LIMITS.post.text.bodyFree.max;
const X_PREVIEW_BUDGET = { measure: xWeightedLength, slice: sliceToXWeight };

function resolveSrc(media: PreviewMedia) {
  return media.url;
}

function MediaTile({
  media,
  mediaBg,
  className,
}: {
  media: PreviewMedia;
  mediaBg: string;
  className?: string;
}) {
  const src = resolveSrc(media);

  return (
    <div
      className={cn('relative overflow-hidden', className)}
      style={{ backgroundColor: mediaBg }}
    >
      {media.kind === 'video' ? (
        <video className="size-full object-cover" muted playsInline src={src} />
      ) : (
        <img
          alt={media.alt ?? ''}
          className="size-full object-cover"
          src={src}
        />
      )}
    </div>
  );
}

function MediaGrid({
  media,
  mediaBg,
  border,
}: {
  media: readonly PreviewMedia[];
  mediaBg: string;
  border: string;
}) {
  const items = media;
  const [first, second, third, fourth] = items;
  if (!first) return null;

  const frame = 'overflow-hidden rounded-2xl border';

  if (!second) {
    return (
      <div className={frame} style={{ borderColor: border }}>
        <MediaTile
          className="max-h-[510px] w-full"
          media={first}
          mediaBg={mediaBg}
        />
      </div>
    );
  }

  if (!third) {
    return (
      <div
        className={cn('grid grid-cols-2 gap-0.5', frame)}
        style={{ borderColor: border }}
      >
        <MediaTile className="aspect-[4/5]" media={first} mediaBg={mediaBg} />
        <MediaTile className="aspect-[4/5]" media={second} mediaBg={mediaBg} />
      </div>
    );
  }

  if (!fourth) {
    return (
      <div
        className={cn('grid grid-cols-2 grid-rows-2 gap-0.5', frame)}
        style={{ borderColor: border }}
      >
        <MediaTile
          className="row-span-2 h-full"
          media={first}
          mediaBg={mediaBg}
        />
        <MediaTile className="h-full" media={second} mediaBg={mediaBg} />
        <MediaTile className="h-full" media={third} mediaBg={mediaBg} />
      </div>
    );
  }

  return (
    <div
      className={cn('grid grid-cols-2 grid-rows-2 gap-0.5', frame)}
      style={{ borderColor: border }}
    >
      <MediaTile className="aspect-[4/5]" media={first} mediaBg={mediaBg} />
      <MediaTile className="aspect-[4/5]" media={second} mediaBg={mediaBg} />
      <MediaTile className="aspect-[4/5]" media={third} mediaBg={mediaBg} />
      <MediaTile className="aspect-[4/5]" media={fourth} mediaBg={mediaBg} />
    </div>
  );
}

function VerifiedBadge({ className }: { className?: string }) {
  return (
    <svg
      aria-label="Verified account"
      className={className}
      fill={X_BLUE}
      role="img"
      viewBox="0 0 22 22"
    >
      <path d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.27-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z" />
    </svg>
  );
}

function ActionIcon({ icon, color }: { icon: IconSvgElement; color: string }) {
  return (
    <div className="flex items-center" style={{ color }}>
      <Icon icon={icon} className="size-[18px]" strokeWidth={2} />
    </div>
  );
}

function XTweet({
  item,
  name,
  handle,
  avatarUrl,
  verified,
  palette,
  showConnector,
  isLast,
}: {
  item: PreviewEntry;
  name: string;
  handle: string;
  avatarUrl: string | undefined;
  verified: boolean;
  palette: XPalette;
  showConnector: boolean;
  isLast: boolean;
}) {
  const media = item.media;
  const isLong = xWeightedLength(item.text) > X_WEIGHTED_LIMIT;
  const toggle = isLong ? foldToggle('Show more') : undefined;

  return (
    <div
      className={cn('relative flex gap-2 px-4 pt-3', isLast ? 'pb-3' : 'pb-2')}
    >
      {showConnector && (
        <div
          className="absolute top-[58px] -bottom-2.5 left-[38px] w-0.5 -translate-x-1/2"
          style={{ backgroundColor: palette.connector }}
        />
      )}

      <div className="flex size-11 shrink-0 items-center justify-center">
        <Avatar className="size-10" name={name} src={avatarUrl} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1 text-[15px] leading-5">
          <span className="truncate font-bold">{name}</span>
          {verified && <VerifiedBadge className="size-[18px] shrink-0" />}
          <span className="truncate" style={{ color: palette.textSecondary }}>
            @{handle}
          </span>
          <span style={{ color: palette.textSecondary }}>·</span>
          <span className="shrink-0" style={{ color: palette.textSecondary }}>
            now
          </span>
          <Icon
            icon={MoreHorizontalIcon}
            className="ml-auto size-[18px] shrink-0"
            style={{ color: palette.textSecondary }}
          />
        </div>

        {toggle ? (
          <>
            {toggle.input}
            <div className="fold-short">
              <TextRender
                budget={X_PREVIEW_BUDGET}
                className="mt-0.5 text-[15px] leading-5"
                linkColor={X_BLUE}
                maxChars={X_WEIGHTED_LIMIT}
                text={item.text}
              />
              <label
                className="mt-0.5 inline-block cursor-pointer text-[15px] leading-5 hover:underline"
                htmlFor={toggle.id}
                style={{ color: X_BLUE }}
              >
                Show more
              </label>
            </div>
            <div className="fold-full">
              <TextRender
                className="mt-0.5 text-[15px] leading-5"
                linkColor={X_BLUE}
                text={item.text}
              />
            </div>
          </>
        ) : (
          item.text && (
            <TextRender
              className="mt-0.5 text-[15px] leading-5"
              linkColor={X_BLUE}
              text={item.text}
            />
          )
        )}

        {media.length > 0 && (
          <div className="mt-3">
            <MediaGrid
              border={palette.border}
              media={media}
              mediaBg={palette.mediaBg}
            />
          </div>
        )}

        {toggle && (
          <label
            className="fold-less mt-3 block cursor-pointer text-[15px] leading-5 hover:underline"
            htmlFor={toggle.id}
            style={{ color: X_BLUE }}
          >
            Show less
          </label>
        )}

        <div className="mt-3 flex items-center justify-between pr-1">
          <ActionIcon color={palette.textSecondary} icon={BubbleChatIcon} />
          <ActionIcon color={palette.textSecondary} icon={RepeatIcon} />
          <ActionIcon color={palette.textSecondary} icon={FavouriteIcon} />
          <ActionIcon color={palette.textSecondary} icon={BarChartIcon} />
          <div className="flex items-center gap-3">
            <ActionIcon color={palette.textSecondary} icon={Bookmark01Icon} />
            <ActionIcon color={palette.textSecondary} icon={Upload04Icon} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function XPreview({ size, post, theme, className }: PreviewProps) {
  const palette = PALETTE[theme];
  const items = postEntries(post);
  const name = post.author.name ?? 'Your name';
  const handle = post.author.handle ?? 'yourhandle';
  const avatarUrl = post.author.avatarUrl ?? undefined;

  return (
    <PreviewContainer
      className={cn(
        size === 'lg' ? 'max-w-[598px]' : 'max-w-[380px]',
        className
      )}
      style={{ backgroundColor: palette.surface, color: palette.textPrimary }}
    >
      {items.map((item, index) => (
        <XTweet
          avatarUrl={avatarUrl}
          verified={post.author.verified === true}
          handle={handle}
          item={item}
          key={item.id}
          name={name}
          palette={palette}
          showConnector={index < items.length - 1}
          isLast={index === items.length - 1}
        />
      ))}
    </PreviewContainer>
  );
}
