import type { Child } from '#jsx/jsx-runtime';

import { cn } from './cn';

import { codePointBudget, foldText } from './fold-text';
import { foldToggle } from './fold-toggle';

const TOKEN_SPLIT = /(https?:\/\/[^\s]+|[#@][\p{L}\p{N}_]+)/gu;
const TOKEN_TEST = /^(https?:\/\/[^\s]+|[#@][\p{L}\p{N}_]+)$/u;

const DEFAULT_LINK_COLOR = '#0a66c2';
const DEFAULT_TYPOGRAPHY = 'text-sm leading-normal';
const FONT_SIZE_CLASS = /(^|\s)text-(xs|sm|base|lg|\d?xl|\[)/;

function Highlight({ color, text }: { color: string; text: string }) {
  return <span style={{ color }}>{text}</span>;
}

function highlight(text: string, linkColor: string, linksOnly: boolean) {
  const parts: Child[] = text.split(TOKEN_SPLIT).map((part) => {
    if (!part) return null;
    const isTag = part.startsWith('#') || part.startsWith('@');
    if (TOKEN_TEST.test(part) && !(linksOnly && isTag)) {
      return Highlight({ color: linkColor, text: part });
    }
    return part;
  });
  return parts;
}

function TextLine({
  line,
  lead,
  trailing,
  linkColor,
  linksOnly,
}: {
  line: string;
  lead: Child;
  trailing: Child;
  linkColor: string;
  linksOnly: boolean;
}) {
  return (
    <p className="break-words whitespace-pre-wrap">
      {lead}
      {line
        ? highlight(line, linkColor, linksOnly)
        : !(lead || trailing) && <br />}
      {trailing}
    </p>
  );
}

export interface TextBudget {
  measure: (text: string) => number;
  slice: (text: string, budget: number) => string;
}

export function TextRender({
  text: full,
  className,
  linkColor = DEFAULT_LINK_COLOR,
  maxChars,
  budget = codePointBudget,
  lead,
  trailing,
  linksOnly = false,
}: {
  text: string;
  className?: string;
  linkColor?: string;
  maxChars?: number;
  budget?: TextBudget;
  lead?: Child;
  trailing?: Child;
  linksOnly?: boolean;
}) {
  if (full.trim() === '' && !lead) return null;
  const text =
    maxChars != null && budget.measure(full) > maxChars
      ? budget.slice(full, maxChars)
      : full;
  const lines = text.split('\n');

  return (
    <div
      className={
        className && FONT_SIZE_CLASS.test(className)
          ? className
          : cn(DEFAULT_TYPOGRAPHY, className)
      }
    >
      {lines.map((line, index) =>
        TextLine({
          line,
          lead: index === 0 ? lead : undefined,
          trailing: index === lines.length - 1 ? trailing : undefined,
          linkColor,
          linksOnly,
        })
      )}
    </div>
  );
}

export function FoldedText({
  text,
  maxChars,
  maxLines,
  moreLabel,
  moreColor,
  moreClassName,
  ellipsis = '… ',
  ...rest
}: {
  text: string;
  maxChars: number;
  maxLines?: number;
  moreLabel: string;
  moreColor: string;
  moreClassName?: string;
  ellipsis?: string;
  className?: string;
  linkColor?: string;
  lead?: Child;
}) {
  const folded = foldText(text, { maxChars, maxLines });
  if (folded == null) return <TextRender {...rest} text={text} />;
  const toggle = foldToggle(moreLabel);

  return (
    <>
      {toggle.input}
      <TextRender
        {...rest}
        className={cn('fold-short', rest.className)}
        text={folded}
        trailing={
          <>
            {ellipsis}
            <label
              className={cn(
                'inline-block cursor-pointer hover:underline',
                moreClassName
              )}
              htmlFor={toggle.id}
              style={{ color: moreColor }}
            >
              {moreLabel}
            </label>
          </>
        }
      />
      <TextRender
        {...rest}
        className={cn('fold-full', rest.className)}
        text={text}
      />
    </>
  );
}
