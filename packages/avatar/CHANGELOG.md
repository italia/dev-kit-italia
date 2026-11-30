# @italia/avatar

## 1.0.0-beta.9

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

## 1.0.0-beta.8

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8

## 1.0.0-beta.7

### Patch Changes

- Aggiornamento della versione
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

### Minor Changes

- [#540](https://github.com/italia/dev-kit-italia/pull/540) [`be11291`](https://github.com/italia/dev-kit-italia/commit/be1129144c64c851b61f94963f3dba6f499c7947) Thanks [@Fupete](https://github.com/Fupete)! - Sostituiti i valori hardcoded con var(--#{$prefix}avatar-dot-offset-\*, fallback), fallback esplicito perché questo file vive fuori dallo shadow root di it-avatar

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

## 1.0.0-beta.3

### Patch Changes

- [#511](https://github.com/italia/dev-kit-italia/pull/511) [`fe1096d`](https://github.com/italia/dev-kit-italia/commit/fe1096da6e0eced4506f28dad21bf1b927016529) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fixed text avatars with `href` being unclickable and not triggering mouse interactions (e.g. a wrapping `it-tooltip` opened only on focus, not on hover): `pointer-events: none` is now limited to non-interactive text avatars

- [#511](https://github.com/italia/dev-kit-italia/pull/511) [`fe1096d`](https://github.com/italia/dev-kit-italia/commit/fe1096da6e0eced4506f28dad21bf1b927016529) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Replaced hardcoded `--bsi-` custom property names with the interpolated `$prefix`, so styles keep working with a custom Bootstrap Italia prefix. Also fixed the avatar presence dot reading `--#{$prefix}avatar-dot-offset-top` instead of `--#{$prefix}avatar-dot-offset-bottom` (default aligned to `8px`, as in Bootstrap Italia)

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

- [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd) Thanks [@pnicolli](https://github.com/pnicolli)! - Use $prefix from bsi scss config properly everywhere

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

- [#464](https://github.com/italia/dev-kit-italia/pull/464) [`7f3551f`](https://github.com/italia/dev-kit-italia/commit/7f3551f6f2e015f0a7f4b252cdbc3859a8226903) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add tooltip support for avatar links: wrap `it-avatar` in `it-tooltip` (using its `trigger`/`content` slots) to show contextual info on hover/focus, matching the Bootstrap Italia "Avatar link con tooltip" pattern.
  - `it-avatar` now forwards `it-aria-*` attributes to its rendered `<a>`/`<div>`, so `it-tooltip` can wire up `aria-describedby` on the real link.
  - Fixed `it-avatar ~ span` CSS rules that were unintentionally applying list-item spacing to any sibling `<span>`, including a tooltip's `slot="content"` element.
  - Added a new, separate "Avatar link con tooltip" story/example section (kept distinct from the plain "Avatar con link" section) across Storybook and all framework examples.

### Patch Changes

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19

## 1.0.0-alpha.18

### Minor Changes

- [#437](https://github.com/italia/dev-kit-italia/pull/437) [`5cde271`](https://github.com/italia/dev-kit-italia/commit/5cde2712aad88ac8a16c69266e9c7f8826d11cf3) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fix avatar rendering differences vs Bootstrap Italia (#431):
  - Presence/status dots now use the per-size dot offset/size, so they sit correctly on the circle edge instead of too far inward.
  - The "+N" group balloon no longer shows the dropdown expand caret, keeping the number centred. Adds a `hide-expand-icon` property to `it-dropdown`.
  - The avatar "+N" dropdown menu now centres its arrow on the trigger. Adds an opt-in `center-arrow` property to `it-dropdown` / `it-popover` (standard dropdowns keep the existing fixed notch position).

### Patch Changes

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

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9

## 1.0.0-alpha.8

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8
  - @italia/i18n@1.0.0-alpha.8
  - @italia/icon@1.0.0-alpha.8

## 1.0.0-alpha.7

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7
  - @italia/i18n@1.0.0-alpha.7
  - @italia/icon@1.0.0-alpha.7

## 1.0.0-alpha.6

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46)]:
  - @italia/icon@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6
  - @italia/i18n@1.0.0-alpha.6

## 1.0.0-alpha.5

### Patch Changes

- [#251](https://github.com/italia/dev-kit-italia/pull/251) [`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed design-tokens

- [`f8d05ee`](https://github.com/italia/dev-kit-italia/commit/f8d05eed0c38744e77788499175ec85901c4e092) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed some stories

- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`18e1e61`](https://github.com/italia/dev-kit-italia/commit/18e1e61c9e999713ffc1965a547d08919808dc77)]:
  - @italia/globals@1.0.0-alpha.5
  - @italia/i18n@1.0.0-alpha.5
  - @italia/icon@1.0.0-alpha.5

## 1.0.0-alpha.4

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.4
  - @italia/i18n@1.0.0-alpha.4
  - @italia/icon@1.0.0-alpha.4

## 1.0.0-alpha.3

### Minor Changes

- [#213](https://github.com/italia/dev-kit-italia/pull/213) [`4cb77c2`](https://github.com/italia/dev-kit-italia/commit/4cb77c28e60eb24f51690a81515d6117d3167f68) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Move avatar and footer docs to mdx and align to new structure

- [#204](https://github.com/italia/dev-kit-italia/pull/204) [`532c6d2`](https://github.com/italia/dev-kit-italia/commit/532c6d24169ae9a01673c7d760ccfdb1b58c9a07) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fix some a11y issues, update docs and framework examples

### Patch Changes

- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`d7e298e`](https://github.com/italia/dev-kit-italia/commit/d7e298e8382243a8103dbd687e8bc794a25553b5), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2)]:
  - @italia/globals@1.0.0-alpha.3
  - @italia/icon@1.0.0-alpha.3
  - @italia/i18n@1.0.0-alpha.3

## 0.1.0-alpha.2

### Minor Changes

- [#125](https://github.com/italia/dev-kit-italia/pull/125) [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Aggiunto componente it-avatar e integrato con chip e dropdown

### Patch Changes

- Updated dependencies [[`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0), [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8), [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650), [`54837ca`](https://github.com/italia/dev-kit-italia/commit/54837ca890f854d8f6d8566208f9980505e3a731), [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e), [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0), [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0)]:
  - @italia/globals@0.1.0-alpha.2
  - @italia/dropdown@0.1.0-alpha.2
  - @italia/i18n@0.1.0-alpha.2
  - @italia/icon@0.1.0-alpha.2
