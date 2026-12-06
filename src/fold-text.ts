export const codePointBudget = {
  measure: (text: string) => [...text].length,
  slice: (text: string, budget: number) => [...text].slice(0, budget).join(''),
};

export function foldText(
  text: string,
  { maxChars, maxLines }: { maxChars: number; maxLines?: number }
) {
  let folded = text;
  if (maxLines != null) {
    const lines = folded.split('\n');
    if (lines.length > maxLines) folded = lines.slice(0, maxLines).join('\n');
  }
  if (codePointBudget.measure(folded) > maxChars) {
    const cut = codePointBudget.slice(folded, maxChars);
    const lastSpace = cut.search(/\s\S*$/);
    folded = lastSpace > cut.length / 2 ? cut.slice(0, lastSpace) : cut;
  }
  return folded === text ? null : folded.trimEnd();
}
