# @italia/popover

## 1.0.0-beta.9

### Patch Changes

- [#629](https://github.com/italia/dev-kit-italia/pull/629) [`471681f`](https://github.com/italia/dev-kit-italia/commit/471681f48bb3d68fd881235b8cdbaf6623e820c5) Thanks [@Fupete](https://github.com/Fupete)! - Dropdown, side placements: the arrow points at the middle of the trigger again. With `right-start` and `left-start` the panel rises until the arrow sits 30px from its top edge, where Bootstrap Italia draws the notch of `.dropend` and `.dropstart`: 6px next to a button, 18px next to the one-line `link` trigger. Before, the arrow sat 10px below the middle of a button and further down next to the `link` trigger, because the popover still added a 10px shift that compensated an open animation no longer applied. The other placements keep the panel on the trigger's axis.

- Updated dependencies []:
  - @italia/button@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9

## 1.0.0-beta.8

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8

## 1.0.0-beta.7

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7

## 1.0.0-beta.6

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6

## 1.0.0-beta.5

### Patch Changes

- [`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd) Thanks [@astagi](https://github.com/astagi)! - Fix mobile menu border and focus state regressions
  - `@italia/megamenu`: the panel border was always fully shown regardless
    of breakpoint; it now shows a border on every side from `lg` up, and
    only on the top/bottom edges on mobile, matching the upcoming
    bootstrap-italia fix (bootstrap-italia#1949).
  - `@italia/megamenu`: removed the dead `.shadow-lg` class from the
    trigger content markup, mirroring the same removal on the BSI side.
  - `@italia/popover`: the arrow is always rotated 45deg regardless of
    placement, so which pair of sides is visually exposed depends on
    which side of the trigger the popover ends up placed on — that
    information was previously discarded after positioning. Now exposed
    as a `data-side` attribute on the arrow element so consumers can
    style its border correctly per placement, and the fixed notch offset
    now compensates for a consumer-added border and for the notch size
    deviating from its default, so the arrow stays flush against the
    panel edge.
  - `@italia/dropdown`: the popover arrow had no border of its own, so a
    bordered dropdown panel (also from bootstrap-italia#1949) would show
    with a borderless arrow. Uses the new `data-side` attribute from
    `@italia/popover` to apply the correct border sides for every
    placement (bottom/top/left/right), not just the default one.
  - `@italia/header`: keyboard focus on a dropdown/megamenu trigger no
    longer hides the active-state border color — the mobile-nav focus rule
    was forcing a fixed transparent color instead of respecting the
    active/inactive state.
  - `@italia/header`: a plain dropdown nav item inside the mobile menu
    modal showed a border on all four sides instead of only top/bottom,
    once bootstrap-italia#1949 gives the dropdown panel a default border
    — now trimmed to match the same navbar-only treatment already applied
    to `@italia/megamenu`'s panel.

- Updated dependencies []:
  - @italia/button@1.0.0-beta.5
  - @italia/globals@1.0.0-beta.5

## 1.0.0-beta.4

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4

## 1.0.0-beta.3

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3

## 1.0.0-beta.2

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/button@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2

## 1.0.0-beta.1

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd) Thanks [@pnicolli](https://github.com/pnicolli)! - Use $prefix from bsi scss config properly everywhere

- [#507](https://github.com/italia/dev-kit-italia/pull/507) [`8583808`](https://github.com/italia/dev-kit-italia/commit/8583808a10437ff7dfc44a6ce5886315a7b35fa8) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fix header on mobile. Make optional to focus on close button on modal open.

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/button@1.0.0-beta.1

## 1.0.0-beta.0

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/button@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0

## 1.0.0-alpha.19

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/button@1.0.0-alpha.19

## 1.0.0-alpha.18

### Minor Changes

- [#437](https://github.com/italia/dev-kit-italia/pull/437) [`5cde271`](https://github.com/italia/dev-kit-italia/commit/5cde2712aad88ac8a16c69266e9c7f8826d11cf3) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fix avatar rendering differences vs Bootstrap Italia (#431):
  - Presence/status dots now use the per-size dot offset/size, so they sit correctly on the circle edge instead of too far inward.
  - The "+N" group balloon no longer shows the dropdown expand caret, keeping the number centred. Adds a `hide-expand-icon` property to `it-dropdown`.
  - The avatar "+N" dropdown menu now centres its arrow on the trigger. Adds an opt-in `center-arrow` property to `it-dropdown` / `it-popover` (standard dropdowns keep the existing fixed notch position).

### Patch Changes

- Updated dependencies []:
  - @italia/button@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18

## 1.0.0-alpha.17

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17

## 1.0.0-alpha.16

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16

## 1.0.0-alpha.15

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15

## 1.0.0-alpha.14

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14

## 1.0.0-alpha.13

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13

## 1.0.0-alpha.12

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/button@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12

## 1.0.0-alpha.11

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11

## 1.0.0-alpha.10

### Patch Changes

- [#94](https://github.com/italia/dev-kit-italia/pull/94) [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added header component

- [#333](https://github.com/italia/dev-kit-italia/pull/333) [`fd4d575`](https://github.com/italia/dev-kit-italia/commit/fd4d5757a716a1d266328b4e53f5180154720321) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-toolbar component

- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10
  - @italia/button@1.0.0-alpha.10

## 1.0.0-alpha.9

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/button@1.0.0-alpha.9

## 1.0.0-alpha.8

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.8
  - @italia/globals@1.0.0-alpha.8

## 1.0.0-alpha.7

### Patch Changes

- [`22eb901`](https://github.com/italia/dev-kit-italia/commit/22eb901eae2c2a4cae23b981f39ec838805e2c8c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated docs with link to components

- [#308](https://github.com/italia/dev-kit-italia/pull/308) [`07eea32`](https://github.com/italia/dev-kit-italia/commit/07eea3205e1cdd19ecd2bd069d337003c5c6f730) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-megamenu component

- Updated dependencies [[`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40), [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c)]:
  - @italia/button@1.0.0-alpha.7
  - @italia/globals@1.0.0-alpha.7

## 1.0.0-alpha.6

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46)]:
  - @italia/button@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6

## 1.0.0-alpha.5

### Patch Changes

- [#251](https://github.com/italia/dev-kit-italia/pull/251) [`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed design-tokens

- [#129](https://github.com/italia/dev-kit-italia/pull/129) [`0b53eba`](https://github.com/italia/dev-kit-italia/commit/0b53ebabfead90e66cc621c9e3ed4d1b0296554d) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Popover documentation and global styling

- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`f8d05ee`](https://github.com/italia/dev-kit-italia/commit/f8d05eed0c38744e77788499175ec85901c4e092)]:
  - @italia/globals@1.0.0-alpha.5
  - @italia/button@1.0.0-alpha.5

## 1.0.0-alpha.4

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.4
  - @italia/globals@1.0.0-alpha.4

## 1.0.0-alpha.3

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`d0312a7`](https://github.com/italia/dev-kit-italia/commit/d0312a7af33f7fa0bca62e3500a1f2babb760775), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`aa2bae9`](https://github.com/italia/dev-kit-italia/commit/aa2bae9f2687f31efbff1d94fb5edafa87882761), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2), [`7b3fd82`](https://github.com/italia/dev-kit-italia/commit/7b3fd821de6675e5f96acd0956e3560ae3d863c8)]:
  - @italia/globals@1.0.0-alpha.3
  - @italia/button@1.0.0-alpha.3

## 0.1.0-alpha.2

### Minor Changes

- [#78](https://github.com/italia/dev-kit-italia/pull/78) [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b) Thanks [@pnicolli](https://github.com/pnicolli)! - Rinominato in Dev Kit Italia

- [#20](https://github.com/italia/dev-kit-italia/pull/20) [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0) Thanks [@pnicolli](https://github.com/pnicolli)! - Aggiunti i componenti popover e dropdown.

### Patch Changes

- Updated dependencies [[`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0), [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8), [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650), [`54837ca`](https://github.com/italia/dev-kit-italia/commit/54837ca890f854d8f6d8566208f9980505e3a731), [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e), [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0), [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df)]:
  - @italia/globals@0.1.0-alpha.2
