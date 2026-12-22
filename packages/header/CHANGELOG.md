# @italia/header

## 1.0.0-beta.9

### Patch Changes

- [#631](https://github.com/italia/dev-kit-italia/pull/631) [`0e4e10b`](https://github.com/italia/dev-kit-italia/commit/0e4e10b6c01b3094aa209b199785ba75782473e6) Thanks [@Fupete](https://github.com/Fupete)! - Ready for the Bootstrap Italia color utilities on the tokens (italia/bootstrap-italia#1651): the dimmer variants and the separator of the header modal navigation read the semantic tokens instead of the `--bsi-primary-rgb`, `--bsi-dark-rgb` and `--bsi-300` properties, which Bootstrap Italia removes; `it-progress` with `color="info"` renders the bar with `bg-secondary`, the main name of the `info` alias. No visual change.

- [#636](https://github.com/italia/dev-kit-italia/pull/636) [`f14cb4b`](https://github.com/italia/dev-kit-italia/commit/f14cb4b6824e1b770123cfa8971ded1aa31d8c89) Thanks [@Fupete](https://github.com/Fupete)! - **Breaking:** the `modal-header-theme` attribute of `it-header` takes `primary` instead of `dark` for the mobile modal header on the primary color background (class `modal-header-theme-primary` instead of `modal-header-theme-dark`). `dark` is no longer accepted: replace `modal-header-theme="dark"` with `modal-header-theme="primary"`. `light` is unchanged.

- Updated dependencies [[`f3bcd8c`](https://github.com/italia/dev-kit-italia/commit/f3bcd8c2a06bba4cd11d39fa619a6cda53286b36), [`7dd414c`](https://github.com/italia/dev-kit-italia/commit/7dd414c01d1135f4104305580edc65830c5e5c55), [`45ccbaa`](https://github.com/italia/dev-kit-italia/commit/45ccbaad7357b7dcc4ac9d6f2ea8a4d0233c7bad), [`471681f`](https://github.com/italia/dev-kit-italia/commit/471681f48bb3d68fd881235b8cdbaf6623e820c5), [`82e7eb2`](https://github.com/italia/dev-kit-italia/commit/82e7eb28ad5995e490fcf01898fabc833e3ef853), [`40b1aa2`](https://github.com/italia/dev-kit-italia/commit/40b1aa290488e0d593254dbd2b533d536646af81), [`30f5a40`](https://github.com/italia/dev-kit-italia/commit/30f5a40a36ec70495449f743f1e6b912a9ed2f12), [`2665a37`](https://github.com/italia/dev-kit-italia/commit/2665a3762434b116d1beeb34fd4d0c3e9848f24f)]:
  - @italia/dropdown@1.0.0-beta.9
  - @italia/modal@1.0.0-beta.9
  - @italia/button@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

## 1.0.0-beta.8

### Patch Changes

- [#601](https://github.com/italia/dev-kit-italia/pull/601) [`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1) Thanks [@Fupete](https://github.com/Fupete)! - Focus rings now read the bootstrap-italia `--bsi-focus-*` custom properties (inner and outer ring color and width) instead of the Sass variables `$focus-outline-color-in`/`-out`, which bootstrap-italia removes, and of values written by hand. Tabs use the inset ring of bootstrap-italia (3px outer ring on the edge, 2px inner ring inside) with colors swapped and full opacity on `.nav-dark`. The callout toggle read a custom property that does not exist (`--bsi-focus-outline-color`) and now reads the outer ring color. Requires the bootstrap-italia version that adds the `--bsi-focus-*` properties.

- Updated dependencies [[`6c808b5`](https://github.com/italia/dev-kit-italia/commit/6c808b56981f4efc9313a8c0902a0c42c9fab43e)]:
  - @italia/dropdown@1.0.0-beta.8
  - @italia/button@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8
  - @italia/modal@1.0.0-beta.8

## 1.0.0-beta.7

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`6052952`](https://github.com/italia/dev-kit-italia/commit/605295289a03497f233c9a5531b83f72c16c5982), [`0a87d67`](https://github.com/italia/dev-kit-italia/commit/0a87d671ff088b3af02ffd9569bc9df0fe77ddef)]:
  - @italia/dropdown@1.0.0-beta.7
  - @italia/modal@1.0.0-beta.7
  - @italia/button@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

## 1.0.0-beta.6

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`cbe423d`](https://github.com/italia/dev-kit-italia/commit/cbe423d4793ff2916f59ccf00ac2fb2e6d264484)]:
  - @italia/modal@1.0.0-beta.6
  - @italia/button@1.0.0-beta.6
  - @italia/dropdown@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6

## 1.0.0-beta.5

### Patch Changes

- [`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd) Thanks [@astagi](https://github.com/astagi)! - Allineamento a bootstrap-italia#1914: ring di focus inset sulle voci di dropdown e sulla navbar mobile, link heading/footer del megamenu a tutta larghezza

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
  - @italia/modal@1.0.0-beta.5

## 1.0.0-beta.4

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`039dd40`](https://github.com/italia/dev-kit-italia/commit/039dd40d29704ea240a39684339f08d791343f17)]:
  - @italia/modal@1.0.0-beta.4
  - @italia/button@1.0.0-beta.4
  - @italia/dropdown@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

## 1.0.0-beta.3

### Patch Changes

- [#519](https://github.com/italia/dev-kit-italia/pull/519) [`9294912`](https://github.com/italia/dev-kit-italia/commit/92949120525f2486434b2ca56a9a784e61e1c9d6) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed navabar link border color on mobile

- [#511](https://github.com/italia/dev-kit-italia/pull/511) [`fe1096d`](https://github.com/italia/dev-kit-italia/commit/fe1096da6e0eced4506f28dad21bf1b927016529) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Replaced hardcoded `--bsi-` custom property names with the interpolated `$prefix`, so styles keep working with a custom Bootstrap Italia prefix. Also fixed the avatar presence dot reading `--#{$prefix}avatar-dot-offset-top` instead of `--#{$prefix}avatar-dot-offset-bottom` (default aligned to `8px`, as in Bootstrap Italia)

- Updated dependencies []:
  - @italia/button@1.0.0-beta.3
  - @italia/dropdown@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3
  - @italia/modal@1.0.0-beta.3

## 1.0.0-beta.2

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/button@1.0.0-beta.2
  - @italia/dropdown@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2
  - @italia/modal@1.0.0-beta.2

## 1.0.0-beta.1

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd) Thanks [@pnicolli](https://github.com/pnicolli)! - Use $prefix from bsi scss config properly everywhere

- [#507](https://github.com/italia/dev-kit-italia/pull/507) [`8583808`](https://github.com/italia/dev-kit-italia/commit/8583808a10437ff7dfc44a6ce5886315a7b35fa8) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fix header on mobile. Make optional to focus on close button on modal open.

- Updated dependencies [[`2cb1023`](https://github.com/italia/dev-kit-italia/commit/2cb102330500ebe596a93e361cc8342a56fa7a3e), [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4), [`7df75f1`](https://github.com/italia/dev-kit-italia/commit/7df75f1ae0665be7c11043737ca019bef83e696f), [`8583808`](https://github.com/italia/dev-kit-italia/commit/8583808a10437ff7dfc44a6ce5886315a7b35fa8)]:
  - @italia/dropdown@1.0.0-beta.1
  - @italia/globals@1.0.0-beta.1
  - @italia/button@1.0.0-beta.1
  - @italia/modal@1.0.0-beta.1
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
  - @italia/modal@1.0.0-beta.0

## 1.0.0-alpha.19

### Patch Changes

- [#454](https://github.com/italia/dev-kit-italia/pull/454) [`231ec99`](https://github.com/italia/dev-kit-italia/commit/231ec99eb950292f5040793d419b49ae30943d1e) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed header mobile styles

- [`812509a`](https://github.com/italia/dev-kit-italia/commit/812509a74574e01ff14b1c51232228381bfe6530) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed accessibility labels in header examples and stories

- [#453](https://github.com/italia/dev-kit-italia/pull/453) [`b2a220e`](https://github.com/italia/dev-kit-italia/commit/b2a220e413a514220a54b9bd9ff93887bba7c378) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed megamenu styles, focus and a11y axe tools

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832), [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832), [`b2a220e`](https://github.com/italia/dev-kit-italia/commit/b2a220e413a514220a54b9bd9ff93887bba7c378), [`7b23069`](https://github.com/italia/dev-kit-italia/commit/7b230696944bd32070dbadcb94e039ba4b4b9f19), [`46dab26`](https://github.com/italia/dev-kit-italia/commit/46dab266b9a210d0a5680d231bced9f9945c5a13)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/modal@1.0.0-alpha.19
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
  - @italia/modal@1.0.0-alpha.18

## 1.0.0-alpha.17

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.17
  - @italia/dropdown@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17
  - @italia/modal@1.0.0-alpha.17

## 1.0.0-alpha.16

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.16
  - @italia/dropdown@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16
  - @italia/modal@1.0.0-alpha.16

## 1.0.0-alpha.15

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.15
  - @italia/dropdown@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15
  - @italia/modal@1.0.0-alpha.15

## 1.0.0-alpha.14

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.14
  - @italia/dropdown@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14
  - @italia/modal@1.0.0-alpha.14

## 1.0.0-alpha.13

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.13
  - @italia/dropdown@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13
  - @italia/modal@1.0.0-alpha.13

## 1.0.0-alpha.12

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/dropdown@1.0.0-alpha.12
  - @italia/button@1.0.0-alpha.12
  - @italia/modal@1.0.0-alpha.12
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
  - @italia/modal@1.0.0-alpha.11

## 1.0.0-alpha.10

### Patch Changes

- [#94](https://github.com/italia/dev-kit-italia/pull/94) [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added header component

- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a), [`fd4d575`](https://github.com/italia/dev-kit-italia/commit/fd4d5757a716a1d266328b4e53f5180154720321)]:
  - @italia/dropdown@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10
  - @italia/modal@1.0.0-alpha.10
  - @italia/button@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10
