# @italia/megamenu

## 1.0.0-beta.9

### Patch Changes

- [#627](https://github.com/italia/dev-kit-italia/pull/627) [`82e7eb2`](https://github.com/italia/dev-kit-italia/commit/82e7eb28ad5995e490fcf01898fabc833e3ef853) Thanks [@Fupete](https://github.com/Fupete)! - With the default list role the megamenu trigger has `aria-haspopup="false"`, as in the dropdown, instead of announcing an application menu. The dropdown no longer sets `aria-orientation` on the `list` role with `full-width`, where it is not allowed; menu, listbox and tree keep `horizontal` with `full-width`.

- Updated dependencies [[`f3bcd8c`](https://github.com/italia/dev-kit-italia/commit/f3bcd8c2a06bba4cd11d39fa619a6cda53286b36), [`7dd414c`](https://github.com/italia/dev-kit-italia/commit/7dd414c01d1135f4104305580edc65830c5e5c55), [`45ccbaa`](https://github.com/italia/dev-kit-italia/commit/45ccbaad7357b7dcc4ac9d6f2ea8a4d0233c7bad), [`471681f`](https://github.com/italia/dev-kit-italia/commit/471681f48bb3d68fd881235b8cdbaf6623e820c5), [`82e7eb2`](https://github.com/italia/dev-kit-italia/commit/82e7eb28ad5995e490fcf01898fabc833e3ef853), [`2665a37`](https://github.com/italia/dev-kit-italia/commit/2665a3762434b116d1beeb34fd4d0c3e9848f24f)]:
  - @italia/dropdown@1.0.0-beta.9
  - @italia/button@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

## 1.0.0-beta.8

### Patch Changes

- [#597](https://github.com/italia/dev-kit-italia/pull/597) [`6c808b5`](https://github.com/italia/dev-kit-italia/commit/6c808b56981f4efc9313a8c0902a0c42c9fab43e) Thanks [@Fupete](https://github.com/Fupete)! - Fix the dropdown panel's distance and width.

  The distance between trigger and panel was about twice what it should be: an `offset` of `0` was discarded as falsy, so a panel meant to sit flush against the navbar kept the default distance, and Bootstrap Italia's open animation ended on a `margin-top` that was added to the offset instead of replacing it. The default offset is now 12px, where the caret’s point meets the trigger, and the animation no longer shifts the panel.

  Dropdown items no longer wrap, so the panel grows with its longest item as it does in Bootstrap Italia, instead of staying at its minimum width. Wrapping was introduced for the megamenu, whose items sit in fixed-width columns, but applied to every dropdown because both share the item's styles; the megamenu
  now opts into it on its own.

- Updated dependencies [[`6c808b5`](https://github.com/italia/dev-kit-italia/commit/6c808b56981f4efc9313a8c0902a0c42c9fab43e)]:
  - @italia/dropdown@1.0.0-beta.8
  - @italia/button@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8

## 1.0.0-beta.7

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`6052952`](https://github.com/italia/dev-kit-italia/commit/605295289a03497f233c9a5531b83f72c16c5982)]:
  - @italia/dropdown@1.0.0-beta.7
  - @italia/button@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

## 1.0.0-beta.6

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.6
  - @italia/dropdown@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6

## 1.0.0-beta.5

### Patch Changes

- [`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd) Thanks [@astagi](https://github.com/astagi)! - Allineamento a bootstrap-italia#1914: ring di focus inset sulle voci di dropdown e sulla navbar mobile, link heading/footer del megamenu a tutta larghezza

- [`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd) Thanks [@astagi](https://github.com/astagi)! - fix: disconnected token/property regressions found by the BSI #1888 audit (refs #524)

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

- Updated dependencies [[`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd), [`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd)]:
  - @italia/dropdown@1.0.0-beta.5
  - @italia/button@1.0.0-beta.5
  - @italia/globals@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5

## 1.0.0-beta.4

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.4
  - @italia/dropdown@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

## 1.0.0-beta.3

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.3
  - @italia/dropdown@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3

## 1.0.0-beta.2

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/button@1.0.0-beta.2
  - @italia/dropdown@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2

## 1.0.0-beta.1

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`2cb1023`](https://github.com/italia/dev-kit-italia/commit/2cb102330500ebe596a93e361cc8342a56fa7a3e), [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/dropdown@1.0.0-beta.1
  - @italia/globals@1.0.0-beta.1
  - @italia/button@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

## 1.0.0-beta.0

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/button@1.0.0-beta.0
  - @italia/dropdown@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0

## 1.0.0-alpha.19

### Patch Changes

- [#453](https://github.com/italia/dev-kit-italia/pull/453) [`b2a220e`](https://github.com/italia/dev-kit-italia/commit/b2a220e413a514220a54b9bd9ff93887bba7c378) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed megamenu styles, focus and a11y axe tools

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832), [`b2a220e`](https://github.com/italia/dev-kit-italia/commit/b2a220e413a514220a54b9bd9ff93887bba7c378), [`7b23069`](https://github.com/italia/dev-kit-italia/commit/7b230696944bd32070dbadcb94e039ba4b4b9f19), [`46dab26`](https://github.com/italia/dev-kit-italia/commit/46dab266b9a210d0a5680d231bced9f9945c5a13)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/dropdown@1.0.0-alpha.19
  - @italia/button@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19

## 1.0.0-alpha.18

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`5cde271`](https://github.com/italia/dev-kit-italia/commit/5cde2712aad88ac8a16c69266e9c7f8826d11cf3)]:
  - @italia/dropdown@1.0.0-alpha.18
  - @italia/button@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18

## 1.0.0-alpha.17

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.17
  - @italia/dropdown@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17

## 1.0.0-alpha.16

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.16
  - @italia/dropdown@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16

## 1.0.0-alpha.15

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.15
  - @italia/dropdown@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15

## 1.0.0-alpha.14

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.14
  - @italia/dropdown@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14

## 1.0.0-alpha.13

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.13
  - @italia/dropdown@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13

## 1.0.0-alpha.12

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/dropdown@1.0.0-alpha.12
  - @italia/button@1.0.0-alpha.12
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12

## 1.0.0-alpha.11

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.11
  - @italia/dropdown@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11

## 1.0.0-alpha.10

### Patch Changes

- [#94](https://github.com/italia/dev-kit-italia/pull/94) [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added header component

- [`88bdc22`](https://github.com/italia/dev-kit-italia/commit/88bdc22f0a1c2322bf5ebf3d1a7bfaa3fbc83f02) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fix megamenu items width and fouc styles

- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a), [`fd4d575`](https://github.com/italia/dev-kit-italia/commit/fd4d5757a716a1d266328b4e53f5180154720321)]:
  - @italia/dropdown@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10
  - @italia/button@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10

## 1.0.0-alpha.9

### Minor Changes

- [#358](https://github.com/italia/dev-kit-italia/pull/358) [`95cb4d6`](https://github.com/italia/dev-kit-italia/commit/95cb4d62fa58c497960fdf602345dc91afe99e99) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Typography variables changes introduced in bsi recent alphas

### Patch Changes

- [`4c41b98`](https://github.com/italia/dev-kit-italia/commit/4c41b982c1f726769e4c3636c46d66d68eceb174) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed bhv for mac/voiceover/firefox on description text. Fixed role

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`4c41b98`](https://github.com/italia/dev-kit-italia/commit/4c41b982c1f726769e4c3636c46d66d68eceb174), [`95cb4d6`](https://github.com/italia/dev-kit-italia/commit/95cb4d62fa58c497960fdf602345dc91afe99e99), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/button@1.0.0-alpha.9
  - @italia/dropdown@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9

## 1.0.0-alpha.8

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.8
  - @italia/dropdown@1.0.0-alpha.8
  - @italia/globals@1.0.0-alpha.8
  - @italia/icon@1.0.0-alpha.8

## 1.0.0-alpha.7

### Patch Changes

- [#343](https://github.com/italia/dev-kit-italia/pull/343) [`e725862`](https://github.com/italia/dev-kit-italia/commit/e7258623365aa6597da53da3c52abeb1bf84521b) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - fixed megamenu styles

- [#308](https://github.com/italia/dev-kit-italia/pull/308) [`07eea32`](https://github.com/italia/dev-kit-italia/commit/07eea3205e1cdd19ecd2bd069d337003c5c6f730) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-megamenu component

- Updated dependencies [[`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40), [`22eb901`](https://github.com/italia/dev-kit-italia/commit/22eb901eae2c2a4cae23b981f39ec838805e2c8c), [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`07eea32`](https://github.com/italia/dev-kit-italia/commit/07eea3205e1cdd19ecd2bd069d337003c5c6f730)]:
  - @italia/button@1.0.0-alpha.7
  - @italia/globals@1.0.0-alpha.7
  - @italia/dropdown@1.0.0-alpha.7
  - @italia/icon@1.0.0-alpha.7
