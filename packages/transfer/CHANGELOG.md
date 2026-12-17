# @italia/transfer

## 1.0.0-beta.9

### Patch Changes

- [#635](https://github.com/italia/dev-kit-italia/pull/635) [`f9e28a4`](https://github.com/italia/dev-kit-italia/commit/f9e28a473e0708877c307cce3791207e81a93753) Thanks [@Fupete](https://github.com/Fupete)! - Carousel, timeline and transfer no longer read the Bootstrap Italia Sass variable `$v-gap`, which is removed there: margins, paddings and gaps read the `--bsi-spacing-*` token with the same value, sizes and positions carry their value. The accordion focus rule no longer reads `--bsi-accordion-btn-focus-box-shadow`, a property with no effect that Bootstrap Italia removes. No visual change.

- [#617](https://github.com/italia/dev-kit-italia/pull/617) [`2665a37`](https://github.com/italia/dev-kit-italia/commit/2665a3762434b116d1beeb34fd4d0c3e9848f24f) Thanks [@Fupete](https://github.com/Fupete)! - Eight styles no longer read Bootstrap Italia Sass variables due to be removed or made private there (`$transfer-*`, `$card-shadow`, `$dropdown-menu-animation-speed`, `$gray-disabled`, `$neutral-2`): the transfer border and header icon now read `--bsi-color-border-subtle`, the others carry the value. No visual change.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

## 1.0.0-beta.8

### Patch Changes

- [#601](https://github.com/italia/dev-kit-italia/pull/601) [`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1) Thanks [@Fupete](https://github.com/Fupete)! - Focus rings now read the bootstrap-italia `--bsi-focus-*` custom properties (inner and outer ring color and width) instead of the Sass variables `$focus-outline-color-in`/`-out`, which bootstrap-italia removes, and of values written by hand. Tabs use the inset ring of bootstrap-italia (3px outer ring on the edge, 2px inner ring inside) with colors swapped and full opacity on `.nav-dark`. The callout toggle read a custom property that does not exist (`--bsi-focus-outline-color`) and now reads the outer ring color. Requires the bootstrap-italia version that adds the `--bsi-focus-*` properties.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8

## 1.0.0-beta.7

### Patch Changes

- [#578](https://github.com/italia/dev-kit-italia/pull/578) [`c28041f`](https://github.com/italia/dev-kit-italia/commit/c28041f2fcd8abb1ac5372165984e690d3d92ffb) Thanks [@Fupete](https://github.com/Fupete)! - Rimossi gli import di `forms/form-check` di Bootstrap Italia, che sovrascrivevano gli stili v3: niente più sfondo bianco quadrato dietro il cerchio di `it-radio`. Spacing degli inline di `it-checkbox` e `it-radio` allineato a BSI: 24px tra le voci, nessun margine dopo l'ultima, 16px tra le righe che vanno a capo.

- Updated dependencies []:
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

## 1.0.0-beta.5

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5

## 1.0.0-beta.4

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

## 1.0.0-beta.3

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3

## 1.0.0-beta.2

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2

## 1.0.0-beta.1

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [#485](https://github.com/italia/dev-kit-italia/pull/485) [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64) Thanks [@astagi](https://github.com/astagi)! - Updated to bootstrap-italia 3.0.0-beta.4

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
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

## 1.0.0-alpha.19

### Minor Changes

- [#456](https://github.com/italia/dev-kit-italia/pull/456) [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add `commit(detail)` method to `it-transfer`, applying a previously cancelled `it-transfer` event (move to target, move back to source, or reset) without re-dispatching it — enables async confirmation patterns (API calls, user prompts) after `event.preventDefault()`, with no bypass flag needed.

### Patch Changes

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19

## 1.0.0-alpha.18

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18
  - @italia/i18n@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18

## 1.0.0-alpha.17

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17
  - @italia/i18n@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17

## 1.0.0-alpha.16

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16
  - @italia/i18n@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16

## 1.0.0-alpha.15

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15
  - @italia/i18n@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15

## 1.0.0-alpha.14

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14
  - @italia/i18n@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14

## 1.0.0-alpha.13

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13
  - @italia/i18n@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13

## 1.0.0-alpha.12

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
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

## 1.0.0-alpha.10

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/i18n@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10

## 1.0.0-alpha.9

### Minor Changes

- [#359](https://github.com/italia/dev-kit-italia/pull/359) [`d144c97`](https://github.com/italia/dev-kit-italia/commit/d144c972493b2b9d6af7fb3898b3520e7c6fb034) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add transfer component

### Patch Changes

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9
