# @italia/callout

## 1.0.0-beta.9

### Patch Changes

- [`30c7777`](https://github.com/italia/dev-kit-italia/commit/30c77770df2ca26e7a8b042ba7748d2e09ee9d1b) Thanks [@Fupete](https://github.com/Fupete)! - The callout reads its default font family from `--bsi-font-serif` instead of the Bootstrap Italia `$font-family-serif` Sass variable, so it follows the font token when it is customised. The token has no Georgia, serif fallback: they are used only if Lora is not loaded.

- [#637](https://github.com/italia/dev-kit-italia/pull/637) [`9f833ac`](https://github.com/italia/dev-kit-italia/commit/9f833ac5bf4272bf931c67c8c6605974617e1698) Thanks [@Fupete](https://github.com/Fupete)! - **Breaking:** renamed the custom property `--bsi-callout-text-size` to `--bsi-callout-text-font-size`, the name Bootstrap Italia uses. Defaults unchanged (`16px`, `18px` with `big-text`). Set it on `it-callout::part(callout)`: the paragraphs inherit it from there, where Bootstrap Italia declares its own default, so a value on the `it-callout` element alone no longer reaches them.

- [#626](https://github.com/italia/dev-kit-italia/pull/626) [`3f1f104`](https://github.com/italia/dev-kit-italia/commit/3f1f104d988b909bbb4990a6b999ffbf0455b4c8) Thanks [@Fupete](https://github.com/Fupete)! - The callout and its "approfondimento" block read the Bootstrap Italia tokens (`--bsi-spacing-*`, `--bsi-color-border-secondary`) instead of Design Tokens Italia variables read directly or names that do not exist (`--it-spacing-sm`). No visual change.

- Updated dependencies []:
  - @italia/collapse@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9

## 1.0.0-beta.8

### Patch Changes

- [#601](https://github.com/italia/dev-kit-italia/pull/601) [`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1) Thanks [@Fupete](https://github.com/Fupete)! - Focus rings now read the bootstrap-italia `--bsi-focus-*` custom properties (inner and outer ring color and width) instead of the Sass variables `$focus-outline-color-in`/`-out`, which bootstrap-italia removes, and of values written by hand. Tabs use the inset ring of bootstrap-italia (3px outer ring on the edge, 2px inner ring inside) with colors swapped and full opacity on `.nav-dark`. The callout toggle read a custom property that does not exist (`--bsi-focus-outline-color`) and now reads the outer ring color. Requires the bootstrap-italia version that adds the `--bsi-focus-*` properties.

- Updated dependencies []:
  - @italia/collapse@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8

## 1.0.0-beta.7

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7

## 1.0.0-beta.6

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6

## 1.0.0-beta.5

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-beta.5
  - @italia/globals@1.0.0-beta.5

## 1.0.0-beta.4

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4

## 1.0.0-beta.3

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3

## 1.0.0-beta.2

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/collapse@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2

## 1.0.0-beta.1

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd) Thanks [@pnicolli](https://github.com/pnicolli)! - Use $prefix from bsi scss config properly everywhere

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/collapse@1.0.0-beta.1
  - @italia/globals@1.0.0-beta.1

## 1.0.0-beta.0

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/collapse@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0

## 1.0.0-alpha.19

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/collapse@1.0.0-alpha.19

## 1.0.0-alpha.18

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18

## 1.0.0-alpha.17

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17

## 1.0.0-alpha.16

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16

## 1.0.0-alpha.15

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15

## 1.0.0-alpha.14

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14

## 1.0.0-alpha.13

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13

## 1.0.0-alpha.12

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/collapse@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12

## 1.0.0-alpha.11

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11

## 1.0.0-alpha.10

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10
  - @italia/collapse@1.0.0-alpha.10

## 1.0.0-alpha.9

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/collapse@1.0.0-alpha.9

## 1.0.0-alpha.8

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-alpha.8
  - @italia/globals@1.0.0-alpha.8

## 1.0.0-alpha.7

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7
  - @italia/collapse@1.0.0-alpha.7

## 1.0.0-alpha.6

### Patch Changes

- [#299](https://github.com/italia/dev-kit-italia/pull/299) [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Enhanced docs

- Updated dependencies [[`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46)]:
  - @italia/collapse@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6

## 1.0.0-alpha.5

### Minor Changes

- [#146](https://github.com/italia/dev-kit-italia/pull/146) [`a9a5365`](https://github.com/italia/dev-kit-italia/commit/a9a53659c168f846f344129d6b78f974942a8dce) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added callout component

### Patch Changes

- Updated dependencies [[`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e), [`1c1e6e8`](https://github.com/italia/dev-kit-italia/commit/1c1e6e813afe73fe15229a83bc445e59041af86e), [`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f)]:
  - @italia/collapse@1.0.0-alpha.5
  - @italia/globals@1.0.0-alpha.5
