function sameKind(current: Node, next: Node) {
  return (
    current.nodeType === next.nodeType &&
    current.nodeName === next.nodeName &&
    (current.nodeType !== Node.ELEMENT_NODE ||
      (current as Element).getAttribute('type') ===
        (next as Element).getAttribute('type'))
  );
}

function morphAttributes(current: Element, next: Element) {
  for (const name of current.getAttributeNames()) {
    if (!next.hasAttribute(name)) current.removeAttribute(name);
  }
  for (const { name, value } of next.attributes) {
    if (current.getAttribute(name) !== value) current.setAttribute(name, value);
  }
}

function isFallbackStyle(node: Node | null) {
  return node instanceof HTMLStyleElement && 'socialPreviews' in node.dataset;
}

function morphChildren(current: Node, next: Node) {
  const nextChildren = [...next.childNodes];
  let cursor = current.firstChild;
  if (isFallbackStyle(cursor)) cursor = cursor?.nextSibling ?? null;
  for (const nextChild of nextChildren) {
    if (cursor && sameKind(cursor, nextChild)) {
      morphNode(cursor, nextChild);
      cursor = cursor.nextSibling;
      continue;
    }
    if (cursor) cursor.before(nextChild);
    else current.appendChild(nextChild);
  }
  while (cursor) {
    const stale = cursor;
    cursor = cursor.nextSibling;
    stale.remove();
  }
}

function morphNode(current: Node, next: Node) {
  if (current.nodeType === Node.ELEMENT_NODE) {
    morphAttributes(current as Element, next as Element);
    morphChildren(current, next);
    return;
  }
  if (current.nodeValue !== next.nodeValue) current.nodeValue = next.nodeValue;
}

export function morphInto(root: ShadowRoot, markup: string) {
  const template = root.ownerDocument.createElement('template');
  template.innerHTML = markup;
  morphChildren(root, template.content);
}
