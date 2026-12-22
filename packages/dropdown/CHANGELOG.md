# @italia/dropdown

## 1.0.0-beta.9

### Minor Changes

- [#627](https://github.com/italia/dev-kit-italia/pull/627) [`7dd414c`](https://github.com/italia/dev-kit-italia/commit/7dd414c01d1135f4104305580edc65830c5e5c55) Thanks [@Fupete](https://github.com/Fupete)! - it-dropdown: with the default `it-role="list"` the trigger no longer announces a menu (`aria-haspopup` is `false` instead of `true`), as in Bootstrap Italia (italia/bootstrap-italia#2001): the attribute is kept for `it-role="menu"`, `listbox` and `tree`. The menu container is a `role="group"` named by the trigger only when the `header` slot has content, or when the new boolean attribute `it-menu-group` is set; a plain list of links has neither the role nor `aria-labelledby`, which ARIA does not allow on an element without a role. With the other roles the menu keeps `aria-labelledby` as before.

### Patch Changes

- [`f3bcd8c`](https://github.com/italia/dev-kit-italia/commit/f3bcd8c2a06bba4cd11d39fa619a6cda53286b36) Thanks [@Fupete](https://github.com/Fupete)! - Removed a Sass condition on the Bootstrap Italia `$dropdown-padding-y` variable that never produced CSS. No visual change.

- [#629](https://github.com/italia/dev-kit-italia/pull/629) [`45ccbaa`](https://github.com/italia/dev-kit-italia/commit/45ccbaad7357b7dcc4ac9d6f2ea8a4d0233c7bad) Thanks [@Fupete](https://github.com/Fupete)! - Dropdown, `link` variant of the trigger: no padding, so its height is the text line, and the larger label size from `lg`, like `.btn-dropdown` in Bootstrap Italia and the link variant in UI Kit Italia (italia/bootstrap-italia#2026). The underline was already there.

- [#629](https://github.com/italia/dev-kit-italia/pull/629) [`471681f`](https://github.com/italia/dev-kit-italia/commit/471681f48bb3d68fd881235b8cdbaf6623e820c5) Thanks [@Fupete](https://github.com/Fupete)! - Dropdown, side placements: the arrow points at the middle of the trigger again. With `right-start` and `left-start` the panel rises until the arrow sits 30px from its top edge, where Bootstrap Italia draws the notch of `.dropend` and `.dropstart`: 6px next to a button, 18px next to the one-line `link` trigger. Before, the arrow sat 10px below the middle of a button and further down next to the `link` trigger, because the popover still added a 10px shift that compensated an open animation no longer applied. The other placements keep the panel on the trigger's axis.

- [#627](https://github.com/italia/dev-kit-italia/pull/627) [`82e7eb2`](https://github.com/italia/dev-kit-italia/commit/82e7eb28ad5995e490fcf01898fabc833e3ef853) Thanks [@Fupete](https://github.com/Fupete)! - With the default list role the megamenu trigger has `aria-haspopup="false"`, as in the dropdown, instead of announcing an application menu. The dropdown no longer sets `aria-orientation` on the `list` role with `full-width`, where it is not allowed; menu, listbox and tree keep `horizontal` with `full-width`.

- [#617](https://github.com/italia/dev-kit-italia/pull/617) [`2665a37`](https://github.com/italia/dev-kit-italia/commit/2665a3762434b116d1beeb34fd4d0c3e9848f24f) Thanks [@Fupete](https://github.com/Fupete)! - Eight styles no longer read Bootstrap Italia Sass variables due to be removed or made private there (`$transfer-*`, `$card-shadow`, `$dropdown-menu-animation-speed`, `$gray-disabled`, `$neutral-2`): the transfer border and header icon now read `--bsi-color-border-subtle`, the others carry the value. No visual change.

- Updated dependencies [[`471681f`](https://github.com/italia/dev-kit-italia/commit/471681f48bb3d68fd881235b8cdbaf6623e820c5)]:
  - @italia/popover@1.0.0-beta.9
  - @italia/button@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

## 1.0.0-beta.8

### Patch Changes

- [#597](https://github.com/italia/dev-kit-italia/pull/597) [`6c808b5`](https://github.com/italia/dev-kit-italia/commit/6c808b56981f4efc9313a8c0902a0c42c9fab43e) Thanks [@Fupete](https://github.com/Fupete)! - Fix the dropdown panel's distance and width.

  The distance between trigger and panel was about twice what it should be: an `offset` of `0` was discarded as falsy, so a panel meant to sit flush against the navbar kept the default distance, and Bootstrap Italia's open animation ended on a `margin-top` that was added to the offset instead of replacing it. The default offset is now 12px, where the caret’s point meets the trigger, and the animation no longer shifts the panel.

  Dropdown items no longer wrap, so the panel grows with its longest item as it does in Bootstrap Italia, instead of staying at its minimum width. Wrapping was introduced for the megamenu, whose items sit in fixed-width columns, but applied to every dropdown because both share the item's styles; the megamenu
  now opts into it on its own.

- Updated dependencies []:
  - @italia/button@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8
  - @italia/popover@1.0.0-beta.8

## 1.0.0-beta.7

### Patch Changes

- [#572](https://github.com/italia/dev-kit-italia/pull/572) [`6052952`](https://github.com/italia/dev-kit-italia/commit/605295289a03497f233c9a5531b83f72c16c5982) Thanks [@Fupete](https://github.com/Fupete)! - Set `role="list"` explicitly on the dropdown `<ul>` when `it-role` is `list`, restoring list semantics in Safari/VoiceOver.

- Updated dependencies []:
  - @italia/button@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7
  - @italia/popover@1.0.0-beta.7

## 1.0.0-beta.6

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6
  - @italia/popover@1.0.0-beta.6

## 1.0.0-beta.5

### Patch Changes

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

- Updated dependencies [[`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd)]:
  - @italia/popover@1.0.0-beta.5
  - @italia/button@1.0.0-beta.5
  - @italia/globals@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5

## 1.0.0-beta.4

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4
  - @italia/popover@1.0.0-beta.4

## 1.0.0-beta.3

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3
  - @italia/popover@1.0.0-beta.3

## 1.0.0-beta.2

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/button@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2
  - @italia/popover@1.0.0-beta.2

## 1.0.0-beta.1

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [`2cb1023`](https://github.com/italia/dev-kit-italia/commit/2cb102330500ebe596a93e361cc8342a56fa7a3e) Thanks [@pnicolli](https://github.com/pnicolli)! - Added missing opening animation

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4), [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd), [`8583808`](https://github.com/italia/dev-kit-italia/commit/8583808a10437ff7dfc44a6ce5886315a7b35fa8)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/popover@1.0.0-beta.1
  - @italia/button@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

## 1.0.0-beta.0

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/button@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0
  - @italia/popover@1.0.0-beta.0

## 1.0.0-alpha.19

### Patch Changes

- [#453](https://github.com/italia/dev-kit-italia/pull/453) [`b2a220e`](https://github.com/italia/dev-kit-italia/commit/b2a220e413a514220a54b9bd9ff93887bba7c378) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed megamenu styles, focus and a11y axe tools

- [#463](https://github.com/italia/dev-kit-italia/pull/463) [`7b23069`](https://github.com/italia/dev-kit-italia/commit/7b230696944bd32070dbadcb94e039ba4b4b9f19) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fixed dropdown not closing on a second click of its trigger when nested inside another component's shadow DOM (e.g. `it-toolbar-item`'s toolbar dropdown)

- [#447](https://github.com/italia/dev-kit-italia/pull/447) [`46dab26`](https://github.com/italia/dev-kit-italia/commit/46dab266b9a210d0a5680d231bced9f9945c5a13) Thanks [@pnicolli](https://github.com/pnicolli)! - Improved dropdown documentation

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/button@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19
  - @italia/popover@1.0.0-alpha.19

## 1.0.0-alpha.18

### Minor Changes

- [#437](https://github.com/italia/dev-kit-italia/pull/437) [`5cde271`](https://github.com/italia/dev-kit-italia/commit/5cde2712aad88ac8a16c69266e9c7f8826d11cf3) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fix avatar rendering differences vs Bootstrap Italia (#431):
  - Presence/status dots now use the per-size dot offset/size, so they sit correctly on the circle edge instead of too far inward.
  - The "+N" group balloon no longer shows the dropdown expand caret, keeping the number centred. Adds a `hide-expand-icon` property to `it-dropdown`.
  - The avatar "+N" dropdown menu now centres its arrow on the trigger. Adds an opt-in `center-arrow` property to `it-dropdown` / `it-popover` (standard dropdowns keep the existing fixed notch position).

### Patch Changes

- Updated dependencies [[`5cde271`](https://github.com/italia/dev-kit-italia/commit/5cde2712aad88ac8a16c69266e9c7f8826d11cf3)]:
  - @italia/popover@1.0.0-alpha.18
  - @italia/button@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18

## 1.0.0-alpha.17

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17
  - @italia/popover@1.0.0-alpha.17

## 1.0.0-alpha.16

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16
  - @italia/popover@1.0.0-alpha.16

## 1.0.0-alpha.15

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15
  - @italia/popover@1.0.0-alpha.15

## 1.0.0-alpha.14

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14
  - @italia/popover@1.0.0-alpha.14

## 1.0.0-alpha.13

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13
  - @italia/popover@1.0.0-alpha.13

## 1.0.0-alpha.12

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/popover@1.0.0-alpha.12
  - @italia/button@1.0.0-alpha.12
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12

## 1.0.0-alpha.11

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11
  - @italia/popover@1.0.0-alpha.11

## 1.0.0-alpha.10

### Minor Changes

- [#94](https://github.com/italia/dev-kit-italia/pull/94) [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added offset property to chage offset position of dropdown menu

### Patch Changes

- [#94](https://github.com/italia/dev-kit-italia/pull/94) [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added header component

- [#333](https://github.com/italia/dev-kit-italia/pull/333) [`fd4d575`](https://github.com/italia/dev-kit-italia/commit/fd4d5757a716a1d266328b4e53f5180154720321) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-toolbar component

- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a), [`fd4d575`](https://github.com/italia/dev-kit-italia/commit/fd4d5757a716a1d266328b4e53f5180154720321)]:
  - @italia/globals@1.0.0-alpha.10
  - @italia/popover@1.0.0-alpha.10
  - @italia/button@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10

## 1.0.0-alpha.9

### Minor Changes

- [#358](https://github.com/italia/dev-kit-italia/pull/358) [`95cb4d6`](https://github.com/italia/dev-kit-italia/commit/95cb4d62fa58c497960fdf602345dc91afe99e99) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Typography variables changes introduced in bsi recent alphas

- [#352](https://github.com/italia/dev-kit-italia/pull/352) [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add upload component

### Patch Changes

- [`4c41b98`](https://github.com/italia/dev-kit-italia/commit/4c41b982c1f726769e4c3636c46d66d68eceb174) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - fixed default role for dropdown

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/button@1.0.0-alpha.9
  - @italia/popover@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9

## 1.0.0-alpha.8

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.8
  - @italia/globals@1.0.0-alpha.8
  - @italia/icon@1.0.0-alpha.8
  - @italia/popover@1.0.0-alpha.8

## 1.0.0-alpha.7

### Patch Changes

- [`22eb901`](https://github.com/italia/dev-kit-italia/commit/22eb901eae2c2a4cae23b981f39ec838805e2c8c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated docs with link to components

- [#308](https://github.com/italia/dev-kit-italia/pull/308) [`07eea32`](https://github.com/italia/dev-kit-italia/commit/07eea3205e1cdd19ecd2bd069d337003c5c6f730) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-megamenu component

- Updated dependencies [[`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40), [`22eb901`](https://github.com/italia/dev-kit-italia/commit/22eb901eae2c2a4cae23b981f39ec838805e2c8c), [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`07eea32`](https://github.com/italia/dev-kit-italia/commit/07eea3205e1cdd19ecd2bd069d337003c5c6f730)]:
  - @italia/button@1.0.0-alpha.7
  - @italia/globals@1.0.0-alpha.7
  - @italia/popover@1.0.0-alpha.7
  - @italia/icon@1.0.0-alpha.7

## 1.0.0-alpha.6

### Patch Changes

- [`526c4d8`](https://github.com/italia/dev-kit-italia/commit/526c4d8f13a6974d6290f7ca9726fac349218fc5) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed styles

- Updated dependencies [[`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46)]:
  - @italia/button@1.0.0-alpha.6
  - @italia/icon@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6
  - @italia/popover@1.0.0-alpha.6

## 1.0.0-alpha.5

### Patch Changes

- [#230](https://github.com/italia/dev-kit-italia/pull/230) [`18e1e61`](https://github.com/italia/dev-kit-italia/commit/18e1e61c9e999713ffc1965a547d08919808dc77) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added input type="time" doc and examples

- Updated dependencies [[`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e), [`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`0b53eba`](https://github.com/italia/dev-kit-italia/commit/0b53ebabfead90e66cc621c9e3ed4d1b0296554d), [`f8d05ee`](https://github.com/italia/dev-kit-italia/commit/f8d05eed0c38744e77788499175ec85901c4e092)]:
  - @italia/popover@1.0.0-alpha.5
  - @italia/globals@1.0.0-alpha.5
  - @italia/button@1.0.0-alpha.5
  - @italia/icon@1.0.0-alpha.5

## 1.0.0-alpha.4

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.4
  - @italia/globals@1.0.0-alpha.4
  - @italia/icon@1.0.0-alpha.4
  - @italia/popover@1.0.0-alpha.4

## 1.0.0-alpha.3

### Minor Changes

- [#214](https://github.com/italia/dev-kit-italia/pull/214) [`31f51f5`](https://github.com/italia/dev-kit-italia/commit/31f51f5c748672de5f05d45643fe418aa730feef) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed dropdown animation and other icon issues, updated docs structure

### Patch Changes

- [#197](https://github.com/italia/dev-kit-italia/pull/197) [`d0312a7`](https://github.com/italia/dev-kit-italia/commit/d0312a7af33f7fa0bca62e3500a1f2babb760775) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed it-button disabled interaction.

- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`d0312a7`](https://github.com/italia/dev-kit-italia/commit/d0312a7af33f7fa0bca62e3500a1f2babb760775), [`d7e298e`](https://github.com/italia/dev-kit-italia/commit/d7e298e8382243a8103dbd687e8bc794a25553b5), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`aa2bae9`](https://github.com/italia/dev-kit-italia/commit/aa2bae9f2687f31efbff1d94fb5edafa87882761), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2), [`7b3fd82`](https://github.com/italia/dev-kit-italia/commit/7b3fd821de6675e5f96acd0956e3560ae3d863c8)]:
  - @italia/globals@1.0.0-alpha.3
  - @italia/button@1.0.0-alpha.3
  - @italia/icon@1.0.0-alpha.3
  - @italia/popover@1.0.0-alpha.3

## 0.1.0-alpha.2

### Minor Changes

- [#125](https://github.com/italia/dev-kit-italia/pull/125) [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Aggiunto componente it-avatar e integrato con chip e dropdown

- [#78](https://github.com/italia/dev-kit-italia/pull/78) [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b) Thanks [@pnicolli](https://github.com/pnicolli)! - Rinominato in Dev Kit Italia

- [#20](https://github.com/italia/dev-kit-italia/pull/20) [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0) Thanks [@pnicolli](https://github.com/pnicolli)! - Aggiunti i componenti popover e dropdown.

### Patch Changes

- Updated dependencies [[`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0), [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8), [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650), [`54837ca`](https://github.com/italia/dev-kit-italia/commit/54837ca890f854d8f6d8566208f9980505e3a731), [`16c9e6a`](https://github.com/italia/dev-kit-italia/commit/16c9e6ac28f624e7aff6759e0927083bac6b147a), [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e), [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0), [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0)]:
  - @italia/globals@0.1.0-alpha.2
  - @italia/button@0.1.0-alpha.2
  - @italia/popover@0.1.0-alpha.2
  - @italia/icon@0.1.0-alpha.2
