const sheets = new Map<string, CSSStyleSheet>();
const ownSheets = new WeakSet<CSSStyleSheet>();

function canAdoptSheets(shadow: ShadowRoot) {
  return (
    'adoptedStyleSheets' in shadow && 'replaceSync' in CSSStyleSheet.prototype
  );
}

function sheetFor(css: string) {
  let sheet = sheets.get(css);
  if (!sheet) {
    sheet = new CSSStyleSheet();
    sheet.replaceSync(css);
    sheets.set(css, sheet);
    ownSheets.add(sheet);
  }
  return sheet;
}

export function stylePreviewRoot(shadow: ShadowRoot, css: string) {
  const style = shadow.querySelector('style[data-social-previews]');
  if (canAdoptSheets(shadow)) {
    style?.remove();
    const sheet = sheetFor(css);
    if (shadow.adoptedStyleSheets.includes(sheet)) return;
    shadow.adoptedStyleSheets = [
      ...shadow.adoptedStyleSheets.filter((adopted) => !ownSheets.has(adopted)),
      sheet,
    ];
    return;
  }
  if (style) {
    if (style.textContent !== css) style.textContent = css;
    return;
  }
  const fallback = shadow.ownerDocument.createElement('style');
  fallback.dataset.socialPreviews = '';
  fallback.textContent = css;
  shadow.prepend(fallback);
}
