# Contributing

Install the development dependencies with `bun install` before running `bun test`. The packaging tests use the checked-in VSIX configuration and the installed packager.

This is a pure theme. Keep extension runtime code and activation hooks out of the package. The three variants share their hues. Keep syntax roles similar in brightness, with warm brass and one coral accent against the ocean palette.

Change colors in [the palette](scripts/palette.mjs). To add an editor, add an emitter in [the emitters](scripts/emitters.mjs) and register its output in [the generator](scripts/build-themes.mjs). Run `bun run build:themes` and commit the resulting editor files.

Before publishing, bump the package version and write its release notes. After publication, run `bun run check:published -- --strict` until the Marketplace serves that version.

## Reporting

Open an [issue](https://github.com/ADWilkinson/the-flying-dutchman-theme/issues)
with a screenshot, the variant, and the language you're looking at.
