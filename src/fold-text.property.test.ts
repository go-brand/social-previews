import fc from 'fast-check';
import { describe, expect, it } from 'vitest';

import { foldText } from './fold-text';

const textArb = fc.array(
  fc.oneof(fc.string({ unit: 'grapheme' }), fc.constantFrom('\n', ' ', '🌿')),
  { maxLength: 60 }
);

describe('foldText', () => {
  it('returns null exactly when the text fits, else a shorter prefix within both limits', () => {
    fc.assert(
      fc.property(
        textArb.map((parts) => parts.join('')),
        fc.integer({ min: 1, max: 300 }),
        fc.option(fc.integer({ min: 1, max: 6 }), { nil: undefined }),
        (text, maxChars, maxLines) => {
          const folded = foldText(text, { maxChars, maxLines });
          const fits =
            [...text].length <= maxChars &&
            (maxLines == null || text.split('\n').length <= maxLines);

          if (fits) {
            expect(folded).toBeNull();
            return;
          }
          expect(folded).not.toBeNull();
          if (folded == null) return;
          expect(text.startsWith(folded)).toBe(true);
          expect([...folded].length).toBeLessThanOrEqual(maxChars);
          if (maxLines != null) {
            expect(folded.split('\n').length).toBeLessThanOrEqual(maxLines);
          }
        }
      )
    );
  });
});
