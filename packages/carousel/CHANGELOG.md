# @italia/carousel

## 1.0.0-beta.9

### Patch Changes

- [#635](https://github.com/italia/dev-kit-italia/pull/635) [`f9e28a4`](https://github.com/italia/dev-kit-italia/commit/f9e28a473e0708877c307cce3791207e81a93753) Thanks [@Fupete](https://github.com/Fupete)! - Carousel, timeline and transfer no longer read the Bootstrap Italia Sass variable `$v-gap`, which is removed there: margins, paddings and gaps read the `--bsi-spacing-*` token with the same value, sizes and positions carry their value. The accordion focus rule no longer reads `--bsi-accordion-btn-focus-box-shadow`, a property with no effect that Bootstrap Italia removes. No visual change.

- [`39c913a`](https://github.com/italia/dev-kit-italia/commit/39c913ae6c8aee7d991989858ef8079af3922d5e) Thanks [@Fupete](https://github.com/Fupete)! - The carousel pagination dots read their size from `--bsi-carousel-pagination-dot-size` instead of the Bootstrap Italia `$crs-dots-dimension` Sass variable, so the size can be customised like in Bootstrap Italia. The default is `1rem` instead of `16px`: the same size unless the browser font size is changed.

- [#617](https://github.com/italia/dev-kit-italia/pull/617) [`2665a37`](https://github.com/italia/dev-kit-italia/commit/2665a3762434b116d1beeb34fd4d0c3e9848f24f) Thanks [@Fupete](https://github.com/Fupete)! - Eight styles no longer read Bootstrap Italia Sass variables due to be removed or made private there (`$transfer-*`, `$card-shadow`, `$dropdown-menu-animation-speed`, `$gray-disabled`, `$neutral-2`): the transfer border and header icon now read `--bsi-color-border-subtle`, the others carry the value. No visual change.

- Updated dependencies [[`504e042`](https://github.com/italia/dev-kit-italia/commit/504e042a1c1ba57246dfbfeb79a2596c07f8e759)]:
  - @italia/card@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9

## 1.0.0-beta.8

### Patch Changes

- [#601](https://github.com/italia/dev-kit-italia/pull/601) [`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1) Thanks [@Fupete](https://github.com/Fupete)! - Focus rings now read the bootstrap-italia `--bsi-focus-*` custom properties (inner and outer ring color and width) instead of the Sass variables `$focus-outline-color-in`/`-out`, which bootstrap-italia removes, and of values written by hand. Tabs use the inset ring of bootstrap-italia (3px outer ring on the edge, 2px inner ring inside) with colors swapped and full opacity on `.nav-dark`. The callout toggle read a custom property that does not exist (`--bsi-focus-outline-color`) and now reads the outer ring color. Requires the bootstrap-italia version that adds the `--bsi-focus-*` properties.

- Updated dependencies []:
  - @italia/card@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8

## 1.0.0-beta.7

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/card@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/i18n@1.0.0-beta.7

## 1.0.0-beta.6

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/card@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6
  - @italia/i18n@1.0.0-beta.6

## 1.0.0-beta.5

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd)]:
  - @italia/card@1.0.0-beta.5
  - @italia/globals@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5

## 1.0.0-beta.4

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`f43dd5a`](https://github.com/italia/dev-kit-italia/commit/f43dd5a4b7c20a892909312351b3961f5e16cf4b)]:
  - @italia/card@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4

## 1.0.0-beta.3

### Patch Changes

- [#511](https://github.com/italia/dev-kit-italia/pull/511) [`fe1096d`](https://github.com/italia/dev-kit-italia/commit/fe1096da6e0eced4506f28dad21bf1b927016529) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Replaced hardcoded `--bsi-` custom property names with the interpolated `$prefix`, so styles keep working with a custom Bootstrap Italia prefix. Also fixed the avatar presence dot reading `--#{$prefix}avatar-dot-offset-top` instead of `--#{$prefix}avatar-dot-offset-bottom` (default aligned to `8px`, as in Bootstrap Italia)

- Updated dependencies [[`fdae554`](https://github.com/italia/dev-kit-italia/commit/fdae554af8d39c72123b2d4dc9d47b8d930c2743)]:
  - @italia/card@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3

## 1.0.0-beta.2

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/card@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2

## 1.0.0-beta.1

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [#470](https://github.com/italia/dev-kit-italia/pull/470) [`0fe470c`](https://github.com/italia/dev-kit-italia/commit/0fe470c4d850586874c46efd84e7d0431c4b16fd) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fixed `aria-roledescription` being set on the shadow DOM wrapper, where it had no effect since that element carries `role="presentation"`. It is now set on the host element instead, next to the `region` landmark.

- [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd) Thanks [@pnicolli](https://github.com/pnicolli)! - Use $prefix from bsi scss config properly everywhere

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/card@1.0.0-beta.1
  - @italia/i18n@1.0.0-beta.1

## 1.0.0-beta.0

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/card@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0
  - @italia/i18n@1.0.0-beta.0

## 1.0.0-alpha.19

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/card@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19

## 1.0.0-alpha.18

### Minor Changes

- [#423](https://github.com/italia/dev-kit-italia/pull/423) [`855df3c`](https://github.com/italia/dev-kit-italia/commit/855df3c81a5c9037d1b706ae123ecafb3eb5b3a3) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Update carousel Storybook, examples, resolved styling issues, fix unique landmarks violations

### Patch Changes

- Updated dependencies [[`2e97096`](https://github.com/italia/dev-kit-italia/commit/2e970961ebe5f2bfac050b445b81e88cdee75487)]:
  - @italia/card@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18
  - @italia/i18n@1.0.0-alpha.18

## 1.0.0-alpha.17

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/card@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17
  - @italia/i18n@1.0.0-alpha.17

## 1.0.0-alpha.16

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/card@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16
  - @italia/i18n@1.0.0-alpha.16

## 1.0.0-alpha.15

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/card@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15
  - @italia/i18n@1.0.0-alpha.15

## 1.0.0-alpha.14

### Patch Changes

- [`49ecd58`](https://github.com/italia/dev-kit-italia/commit/49ecd5851d03ba0f02ab054488d5e651be28e80f) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - fix it-carousel-slide width in single image variant

- Updated dependencies []:
  - @italia/card@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14
  - @italia/i18n@1.0.0-alpha.14

## 1.0.0-alpha.13

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a225c54`](https://github.com/italia/dev-kit-italia/commit/a225c54a737a3c31e489706e7aa4a9c7b5e1cce7), [`29c534c`](https://github.com/italia/dev-kit-italia/commit/29c534c4792a0bc3fd10d596b494e360713d2c25)]:
  - @italia/card@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13
  - @italia/i18n@1.0.0-alpha.13

## 1.0.0-alpha.12

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156), [`fe80563`](https://github.com/italia/dev-kit-italia/commit/fe8056309b71d74af3e9981429518850ff890f15), [`2773adc`](https://github.com/italia/dev-kit-italia/commit/2773adc7e09b56e0bdfaf3be7ba866a83ab8b2b4)]:
  - @italia/card@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12
  - @italia/i18n@1.0.0-alpha.12

## 1.0.0-alpha.11

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/card@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11
  - @italia/i18n@1.0.0-alpha.11

## 1.0.0-alpha.10

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b), [`381996d`](https://github.com/italia/dev-kit-italia/commit/381996d969682981ba0615641f7ac573be0a76c4), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a), [`fe786d5`](https://github.com/italia/dev-kit-italia/commit/fe786d58fec7212d612baa0b251885dd5ce07fe0)]:
  - @italia/i18n@1.0.0-alpha.10
  - @italia/card@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10

## 1.0.0-alpha.9

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`95cb4d6`](https://github.com/italia/dev-kit-italia/commit/95cb4d62fa58c497960fdf602345dc91afe99e99), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/card@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9

## 1.0.0-alpha.8

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/card@1.0.0-alpha.8
  - @italia/globals@1.0.0-alpha.8
  - @italia/i18n@1.0.0-alpha.8

## 1.0.0-alpha.7

### Minor Changes

- [#307](https://github.com/italia/dev-kit-italia/pull/307) [`37e516b`](https://github.com/italia/dev-kit-italia/commit/37e516ba5750b2d4dd7d13bebdafd4fe778f022d) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added Carousel component

### Patch Changes

- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7
  - @italia/card@1.0.0-alpha.7
  - @italia/i18n@1.0.0-alpha.7
