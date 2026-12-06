import type { CSSProperties } from '#jsx/jsx-runtime';

export type IconSvgElement = readonly (readonly [
  string,
  { readonly [attribute: string]: string | number },
])[];

const SVG_ATTRIBUTES = {
  xmlns: 'http://www.w3.org/2000/svg',
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
};

export function Icon({
  icon,
  className,
  style,
  strokeWidth,
  fill = 'none',
}: {
  icon: IconSvgElement;
  className?: string;
  style?: CSSProperties;
  strokeWidth?: number;
  fill?: string;
}) {
  const stroke: Record<string, string | number> =
    strokeWidth === undefined ? {} : { strokeWidth, stroke: 'currentColor' };
  const layers = [...icon].sort(([, a], [, b]) =>
    b.opacity !== undefined ? 1 : a.opacity !== undefined ? -1 : 0
  );
  return (
    <svg
      {...SVG_ATTRIBUTES}
      fill={fill}
      color="currentColor"
      className={className}
      style={style}
      {...stroke}
    >
      {layers.map(([Tag, { key, ...attributes }]) => (
        <Tag key={key} {...attributes} {...stroke} />
      ))}
    </svg>
  );
}
