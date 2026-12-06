import { Fragment, useState, type ReactNode } from 'react';

import { cn } from './cn';

import { codePointBudget, foldText } from './fold-text';

const TOKEN_SPLIT = /(https?:\/\/[^\s]+|[#@][\p{L}\p{N}_]+)/gu;
const TOKEN_TEST = /^(https?:\/\/[^\s]+|[#@][\p{L}\p{N}_]+)$/u;

const DEFAULT_LINK_COLOR = '#0a66c2';

function highlight(text: string, linkColor: string, linksOnly: boolean) {
  const parts: ReactNode[] = text.split(TOKEN_SPLIT).map((part, index) => {
    if (!part) return null;
    const key = `${index}:${part}`;
    const isTag = part.startsWith('#') || part.startsWith('@');
    if (TOKEN_TEST.test(part) && !(linksOnly && isTag)) {
      return (
        <span key={key} style={{ color: linkColor }}>
          {part}
        </span>
      );
    }
    return <Fragment key={key}>{part}</Fragment>;
  });
  return parts;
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
  lead?: ReactNode;
  trailing?: ReactNode;
  linksOnly?: boolean;
}) {
  if (full.trim() === '' && !lead) return null;
  const text =
    maxChars != null && budget.measure(full) > maxChars
      ? budget.slice(full, maxChars)
      : full;
  const lines = text.split('\n');

  return (
    <div className={cn('text-sm leading-normal', className)}>
      {lines.map((line, index) => {
        const key = `${index}:${line}`;
        const isFirst = index === 0;
        const isLast = index === lines.length - 1;
        const hasInline = (isFirst && lead) || (isLast && trailing);
        return (
          <p key={key} className="break-words whitespace-pre-wrap">
            {isFirst && lead}
            {line
              ? highlight(line, linkColor, linksOnly)
              : !hasInline && <br />}
            {isLast && trailing}
          </p>
        );
      })}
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
  lead?: ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const folded = expanded ? null : foldText(text, { maxChars, maxLines });

  return (
    <TextRender
      {...rest}
      text={folded ?? text}
      trailing={
        folded != null && (
          <>
            {ellipsis}
            <button
              className={cn('hover:underline', moreClassName)}
              onClick={() => setExpanded(true)}
              style={{ color: moreColor }}
              type="button"
            >
              {moreLabel}
            </button>
          </>
        )
      }
    />
  );
}
