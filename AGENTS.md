# @gobrand/social-previews

Ultra-realistic social post previews for 13 networks, published to npm as `@gobrand/social-previews`. To use the package, read `skills/social-previews/SKILL.md`. To change it, keep these promises:

- **One network, one bundle.** Each network has `src/networks/<network>.ts` (renderer and stylesheet), `src/react/<network>.ts` and `src/element/<network>.ts`. Nothing a network entry imports may pull in another network. Renderers are plain function declarations and network objects are object literals, so bundlers can drop what isn't used.
- **No runtime dependencies.** Previews are JSX compiled to HTML strings by the package's own runtime (`src/jsx/`), not React. React appears only in `src/react/`.
- **Stylesheets are generated.** Tailwind classes compile into `src/styles/preview-css.generated.ts`, one sheet per network from that network's import graph. Run the `build:styles` script after changing classes; a test fails when a network's sheet misses a class it renders.
- **No class merging.** Class lists must not conflict; `class-conflicts.test.ts` checks every rendered list.
- **Pixel parity.** A change to markup or styles must keep previews looking like the real network.

The source of truth is `packages/social-previews` in Postfast's codebase. The public repository [go-brand/social-previews](https://github.com/go-brand/social-previews) mirrors it with each release; pull requests there are ported back by hand.
