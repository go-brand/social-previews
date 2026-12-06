let nextToggle = 0;

export function resetFoldToggles() {
  nextToggle = 0;
}

export function foldToggle(label: string) {
  nextToggle += 1;
  const id = `fold-${nextToggle}`;
  return {
    id,
    input: (
      <input
        aria-label={label}
        className="fold-toggle"
        id={id}
        type="checkbox"
      />
    ),
  };
}
