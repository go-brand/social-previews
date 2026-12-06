import { PREVIEW_CSS } from './preview-css.generated';

let sharedSheet: CSSStyleSheet | undefined;

function canAdoptSheets(shadow: ShadowRoot) {
  return (
    'adoptedStyleSheets' in shadow && 'replaceSync' in CSSStyleSheet.prototype
  );
}

export function stylePreviewRoot(shadow: ShadowRoot) {
  if (canAdoptSheets(shadow)) {
    sharedSheet ??= new CSSStyleSheet();
    if (sharedSheet.cssRules.length === 0) sharedSheet.replaceSync(PREVIEW_CSS);
    if (!shadow.adoptedStyleSheets.includes(sharedSheet)) {
      shadow.adoptedStyleSheets = [...shadow.adoptedStyleSheets, sharedSheet];
    }
    return;
  }
  if (shadow.querySelector('style[data-social-previews]')) return;
  const style = shadow.ownerDocument.createElement('style');
  style.dataset.socialPreviews = '';
  style.textContent = PREVIEW_CSS;
  shadow.prepend(style);
}
