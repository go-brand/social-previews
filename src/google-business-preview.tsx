import { cn } from './cn';

import { GoogleBusinessIcon } from './google-business-icon';
import { TextRender } from './text-render';
import { PreviewContainer } from './preview-container';
import { GOOGLE_BUSINESS_PALETTE as PALETTE } from './preview-palettes';
import type { PreviewProps } from './preview-types';

export function GoogleBusinessPreview({
  size,
  post,
  theme,
  className,
}: PreviewProps) {
  const palette = PALETTE[theme];
  const photo = post.media.find((media) => media.kind === 'image');
  const button = post.options?.googleBusiness?.callToAction;
  const name = post.author.name ?? 'Your business';

  return (
    <PreviewContainer
      className={cn(
        size === 'lg' ? 'max-w-[480px]' : 'max-w-[360px]',
        className
      )}
      style={{ backgroundColor: palette.surface, color: palette.textPrimary }}
    >
      <div className="flex items-center gap-3 px-4 pt-4 pb-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#4285F4]">
          <GoogleBusinessIcon className="size-5 text-white" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{name}</p>
          <p className="text-xs" style={{ color: palette.textSecondary }}>
            Now
          </p>
        </div>
      </div>

      {photo && (
        <div
          className="aspect-[4/3] w-full overflow-hidden"
          style={{ backgroundColor: palette.mediaBg }}
        >
          <img
            alt={photo.alt ?? ''}
            className="size-full object-cover"
            src={photo.url}
          />
        </div>
      )}

      {post.text && (
        <TextRender
          className="px-4 pt-3 text-sm"
          linkColor={palette.link}
          text={post.text}
        />
      )}

      {button && (
        <div className="px-4 pt-3">
          <span
            className="inline-flex rounded-full border px-4 py-1.5 text-sm font-medium"
            style={{ borderColor: palette.buttonBorder, color: palette.link }}
          >
            {button}
          </span>
        </div>
      )}
      <div className="pb-4" />
    </PreviewContainer>
  );
}
