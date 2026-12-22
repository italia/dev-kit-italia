# @italia/rating

## 1.0.0-beta.9

### Patch Changes

- [#626](https://github.com/italia/dev-kit-italia/pull/626) [`7ded731`](https://github.com/italia/dev-kit-italia/commit/7ded731684078b184dcab36365d381c504b16ac2) Thanks [@Fupete](https://github.com/Fupete)! - Removed a placeholder selector that could never match. No visual change.

- Updated dependencies [[`d59645a`](https://github.com/italia/dev-kit-italia/commit/d59645a5f6530cad72ae9034d323a14dafa52328)]:
  - @italia/radio@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

## 1.0.0-beta.8

### Patch Changes

- [#601](https://github.com/italia/dev-kit-italia/pull/601) [`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1) Thanks [@Fupete](https://github.com/Fupete)! - Focus rings now read the bootstrap-italia `--bsi-focus-*` custom properties (inner and outer ring color and width) instead of the Sass variables `$focus-outline-color-in`/`-out`, which bootstrap-italia removes, and of values written by hand. Tabs use the inset ring of bootstrap-italia (3px outer ring on the edge, 2px inner ring inside) with colors swapped and full opacity on `.nav-dark`. The callout toggle read a custom property that does not exist (`--bsi-focus-outline-color`) and now reads the outer ring color. Requires the bootstrap-italia version that adds the `--bsi-focus-*` properties.

- Updated dependencies [[`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1)]:
  - @italia/radio@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8

## 1.0.0-beta.7

### Patch Changes

- [#578](https://github.com/italia/dev-kit-italia/pull/578) [`c28041f`](https://github.com/italia/dev-kit-italia/commit/c28041f2fcd8abb1ac5372165984e690d3d92ffb) Thanks [@Fupete](https://github.com/Fupete)! - Rimossi gli import di `forms/form-check` di Bootstrap Italia, che sovrascrivevano gli stili v3: niente più sfondo bianco quadrato dietro il cerchio di `it-radio`. Spacing degli inline di `it-checkbox` e `it-radio` allineato a BSI: 24px tra le voci, nessun margine dopo l'ultima, 16px tra le righe che vanno a capo.

- Updated dependencies [[`c28041f`](https://github.com/italia/dev-kit-italia/commit/c28041f2fcd8abb1ac5372165984e690d3d92ffb), [`f5b0ce2`](https://github.com/italia/dev-kit-italia/commit/f5b0ce2018d102915276c7c9af88947d3a65b565)]:
  - @italia/radio@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/i18n@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

## 1.0.0-beta.6

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6
  - @italia/i18n@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6
  - @italia/radio@1.0.0-beta.6

## 1.0.0-beta.5

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5
  - @italia/radio@1.0.0-beta.5

## 1.0.0-beta.4

### Patch Changes

- [#546](https://github.com/italia/dev-kit-italia/pull/546) [`8f7a790`](https://github.com/italia/dev-kit-italia/commit/8f7a790596f735820f655985fda86bedae73d9b1) Thanks [@Fupete](https://github.com/Fupete)! - Circular focus ring on star buttons (align with BSI #1946)

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4
  - @italia/radio@1.0.0-beta.4

## 1.0.0-beta.3

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3
  - @italia/radio@1.0.0-beta.3

## 1.0.0-beta.2

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2
  - @italia/radio@1.0.0-beta.2

## 1.0.0-beta.1

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [#485](https://github.com/italia/dev-kit-italia/pull/485) [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64) Thanks [@astagi](https://github.com/astagi)! - Updated to bootstrap-italia 3.0.0-beta.4

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4), [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/radio@1.0.0-beta.1
  - @italia/i18n@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

## 1.0.0-beta.0

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0
  - @italia/i18n@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0
  - @italia/radio@1.0.0-beta.0

## 1.0.0-alpha.19

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19
  - @italia/radio@1.0.0-alpha.19

## 1.0.0-alpha.18

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18
  - @italia/i18n@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18
  - @italia/radio@1.0.0-alpha.18

## 1.0.0-alpha.17

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17
  - @italia/i18n@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17
  - @italia/radio@1.0.0-alpha.17

## 1.0.0-alpha.16

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16
  - @italia/i18n@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16
  - @italia/radio@1.0.0-alpha.16

## 1.0.0-alpha.15

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15
  - @italia/i18n@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15
  - @italia/radio@1.0.0-alpha.15

## 1.0.0-alpha.14

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14
  - @italia/i18n@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14
  - @italia/radio@1.0.0-alpha.14

## 1.0.0-alpha.13

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13
  - @italia/i18n@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13
  - @italia/radio@1.0.0-alpha.13

## 1.0.0-alpha.12

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/radio@1.0.0-alpha.12
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12
  - @italia/i18n@1.0.0-alpha.12

## 1.0.0-alpha.11

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11
  - @italia/i18n@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11
  - @italia/radio@1.0.0-alpha.11

## 1.0.0-alpha.10

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/i18n@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10
  - @italia/radio@1.0.0-alpha.10

## 1.0.0-alpha.9

### Minor Changes

- [#358](https://github.com/italia/dev-kit-italia/pull/358) [`95cb4d6`](https://github.com/italia/dev-kit-italia/commit/95cb4d62fa58c497960fdf602345dc91afe99e99) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Typography variables changes introduced in bsi recent alphas

### Patch Changes

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9
  - @italia/radio@1.0.0-alpha.9

## 1.0.0-alpha.8

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8
  - @italia/i18n@1.0.0-alpha.8
  - @italia/icon@1.0.0-alpha.8
  - @italia/radio@1.0.0-alpha.8

## 1.0.0-alpha.7

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7
  - @italia/i18n@1.0.0-alpha.7
  - @italia/icon@1.0.0-alpha.7
  - @italia/radio@1.0.0-alpha.7

## 1.0.0-alpha.6

### Patch Changes

- [#299](https://github.com/italia/dev-kit-italia/pull/299) [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Enhanced docs

- Updated dependencies [[`d2d9687`](https://github.com/italia/dev-kit-italia/commit/d2d9687c8baacc655c2dd9aa6fcd938f46b8f4a3), [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46)]:
  - @italia/radio@1.0.0-alpha.6
  - @italia/icon@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6
  - @italia/i18n@1.0.0-alpha.6

## 1.0.0-alpha.5

### Minor Changes

- [#135](https://github.com/italia/dev-kit-italia/pull/135) [`9fc2b8c`](https://github.com/italia/dev-kit-italia/commit/9fc2b8c2890e6139f2892490eb43f330da3cdb38) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added rating component

### Patch Changes

- Updated dependencies [[`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e), [`9fc2b8c`](https://github.com/italia/dev-kit-italia/commit/9fc2b8c2890e6139f2892490eb43f330da3cdb38), [`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`18e1e61`](https://github.com/italia/dev-kit-italia/commit/18e1e61c9e999713ffc1965a547d08919808dc77)]:
  - @italia/radio@1.0.0-alpha.5
  - @italia/globals@1.0.0-alpha.5
  - @italia/i18n@1.0.0-alpha.5
  - @italia/icon@1.0.0-alpha.5
