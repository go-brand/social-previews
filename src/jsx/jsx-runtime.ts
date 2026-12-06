import type * as CSS from 'csstype';

export type CSSProperties = CSS.Properties<string | number> & {
  [customProperty: `--${string}`]: string | number | undefined;
};

const HTML_BRAND: unique symbol = Symbol('html');

export interface Html {
  readonly [HTML_BRAND]: true;
  readonly value: string;
}

export type Child =
  | Html
  | string
  | number
  | boolean
  | null
  | undefined
  | Child[];

type Props = Record<string, unknown> & { children?: Child };
type Component<P> = (props: P) => Html | null;

const VOID_ELEMENTS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'source',
  'track',
  'wbr',
]);

const UNITLESS = new Set([
  'aspectRatio',
  'flex',
  'flexGrow',
  'flexShrink',
  'fontWeight',
  'lineClamp',
  'lineHeight',
  'opacity',
  'order',
  'zIndex',
  'zoom',
]);

const ATTRIBUTE_NAMES: Record<string, string> = {
  className: 'class',
  htmlFor: 'for',
};

const KEBAB_SVG_ATTRIBUTE =
  /^(stroke|fill|clip|font|text|stop|dominant|alignment|letter|word|marker|color)[A-Z]/;

const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};
const NEEDS_ESCAPE = /[&<>"']/g;

export function escapeHtml(text: string) {
  return text.replace(NEEDS_ESCAPE, (char) => ESCAPES[char] ?? char);
}

export function html(value: string) {
  const markup: Html = { [HTML_BRAND]: true, value };
  return markup;
}

function isHtml(value: unknown): value is Html {
  return typeof value === 'object' && value !== null && HTML_BRAND in value;
}

const renderChild: (child: Child) => string = (child) => {
  if (child == null || typeof child === 'boolean') return '';
  if (Array.isArray(child)) return child.map(renderChild).join('');
  if (isHtml(child)) return child.value;
  return escapeHtml(String(child));
};

function kebab(name: string) {
  return name.startsWith('--')
    ? name
    : name.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);
}

function renderStyle(style: CSSProperties) {
  let css = '';
  for (const [name, value] of Object.entries(style)) {
    if (value == null || value === '') continue;
    const unit =
      typeof value === 'number' && value !== 0 && !UNITLESS.has(name)
        ? 'px'
        : '';
    css += `${kebab(name)}:${value}${unit};`;
  }
  return css;
}

function attributeName(name: string) {
  const mapped = ATTRIBUTE_NAMES[name];
  if (mapped) return mapped;
  return KEBAB_SVG_ATTRIBUTE.test(name) ? kebab(name) : name;
}

function renderAttributes(props: Props) {
  let attributes = '';
  for (const [name, value] of Object.entries(props)) {
    if (name === 'children' || name === 'key' || value == null) continue;
    if (name === 'style') {
      const css = renderStyle(value as CSSProperties);
      if (css) attributes += ` style="${escapeHtml(css)}"`;
      continue;
    }
    const isAriaOrData = name.startsWith('aria-') || name.startsWith('data-');
    if (typeof value === 'boolean') {
      if (isAriaOrData) attributes += ` ${name}="${value}"`;
      else if (value) attributes += ` ${attributeName(name)}`;
      continue;
    }
    attributes += ` ${attributeName(name)}="${escapeHtml(String(value))}"`;
  }
  return attributes;
}

export function Fragment({ children }: { children?: Child }) {
  return html(renderChild(children));
}

export function jsx<P extends Props>(type: string | Component<P>, props: P) {
  if (typeof type === 'function') return type(props) ?? html('');
  const open = `<${type}${renderAttributes(props)}>`;
  if (VOID_ELEMENTS.has(type)) return html(open);
  return html(`${open}${renderChild(props.children)}</${type}>`);
}

export { jsx as jsxs, jsx as jsxDEV };

export namespace JSX {
  export type Element = Html;
  export interface ElementChildrenAttribute {
    children: unknown;
  }
  export interface IntrinsicAttributes {
    key?: string | number;
  }
  export interface IntrinsicElements {
    [tag: string]: Record<string, unknown> & {
      children?: Child;
      className?: string;
      style?: CSSProperties;
    };
  }
}
