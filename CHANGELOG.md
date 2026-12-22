# Dev Kit Italia Changelog

This changelog contains all changes from all packages in the monorepo.

## 1.0.0-beta.9

### `accordion`

### Patch Changes

- [#635](https://github.com/italia/dev-kit-italia/pull/635) [`f9e28a4`](https://github.com/italia/dev-kit-italia/commit/f9e28a473e0708877c307cce3791207e81a93753) Thanks [@Fupete](https://github.com/Fupete)! - Carousel, timeline and transfer no longer read the Bootstrap Italia Sass variable `$v-gap`, which is removed there: margins, paddings and gaps read the `--bsi-spacing-*` token with the same value, sizes and positions carry their value. The accordion focus rule no longer reads `--bsi-accordion-btn-focus-box-shadow`, a property with no effect that Bootstrap Italia removes. No visual change.

- Updated dependencies []:
  - @italia/button@1.0.0-beta.9
  - @italia/collapse@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

### `alert`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

### `avatar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

### `back`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `bottom-nav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9
  - @italia/sticky@1.0.0-beta.9

### `breadcrumbs`

### Patch Changes

- [#625](https://github.com/italia/dev-kit-italia/pull/625) [`2c1e184`](https://github.com/italia/dev-kit-italia/commit/2c1e184974bb2dd731b9a1599ca983a3f9125612) Thanks [@Fupete](https://github.com/Fupete)! - Use `--bsi-breadcrumb-separator-spacing` for the separator spacing in the styles applied before the component is defined.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `callout`

### Patch Changes

- [`30c7777`](https://github.com/italia/dev-kit-italia/commit/30c77770df2ca26e7a8b042ba7748d2e09ee9d1b) Thanks [@Fupete](https://github.com/Fupete)! - The callout reads its default font family from `--bsi-font-serif` instead of the Bootstrap Italia `$font-family-serif` Sass variable, so it follows the font token when it is customised. The token has no Georgia, serif fallback: they are used only if Lora is not loaded.

- [#637](https://github.com/italia/dev-kit-italia/pull/637) [`9f833ac`](https://github.com/italia/dev-kit-italia/commit/9f833ac5bf4272bf931c67c8c6605974617e1698) Thanks [@Fupete](https://github.com/Fupete)! - **Breaking:** renamed the custom property `--bsi-callout-text-size` to `--bsi-callout-text-font-size`, the name Bootstrap Italia uses. Defaults unchanged (`16px`, `18px` with `big-text`). Set it on `it-callout::part(callout)`: the paragraphs inherit it from there, where Bootstrap Italia declares its own default, so a value on the `it-callout` element alone no longer reaches them.

- [#626](https://github.com/italia/dev-kit-italia/pull/626) [`3f1f104`](https://github.com/italia/dev-kit-italia/commit/3f1f104d988b909bbb4990a6b999ffbf0455b4c8) Thanks [@Fupete](https://github.com/Fupete)! - The callout and its "approfondimento" block read the Bootstrap Italia tokens (`--bsi-spacing-*`, `--bsi-color-border-secondary`) instead of Design Tokens Italia variables read directly or names that do not exist (`--it-spacing-sm`). No visual change.

- Updated dependencies []:
  - @italia/collapse@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9

### `card`

### Patch Changes

- [#624](https://github.com/italia/dev-kit-italia/pull/624) [`504e042`](https://github.com/italia/dev-kit-italia/commit/504e042a1c1ba57246dfbfeb79a2596c07f8e759) Thanks [@Fupete](https://github.com/Fupete)! - The rounded corners of the list group inside the card are written as plain properties, without the Bootstrap Italia border-radius mixins that are about to be removed. No visual change.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `carousel`

### Patch Changes

- [#635](https://github.com/italia/dev-kit-italia/pull/635) [`f9e28a4`](https://github.com/italia/dev-kit-italia/commit/f9e28a473e0708877c307cce3791207e81a93753) Thanks [@Fupete](https://github.com/Fupete)! - Carousel, timeline and transfer no longer read the Bootstrap Italia Sass variable `$v-gap`, which is removed there: margins, paddings and gaps read the `--bsi-spacing-*` token with the same value, sizes and positions carry their value. The accordion focus rule no longer reads `--bsi-accordion-btn-focus-box-shadow`, a property with no effect that Bootstrap Italia removes. No visual change.

- [`39c913a`](https://github.com/italia/dev-kit-italia/commit/39c913ae6c8aee7d991989858ef8079af3922d5e) Thanks [@Fupete](https://github.com/Fupete)! - The carousel pagination dots read their size from `--bsi-carousel-pagination-dot-size` instead of the Bootstrap Italia `$crs-dots-dimension` Sass variable, so the size can be customised like in Bootstrap Italia. The default is `1rem` instead of `16px`: the same size unless the browser font size is changed.

- [#617](https://github.com/italia/dev-kit-italia/pull/617) [`2665a37`](https://github.com/italia/dev-kit-italia/commit/2665a3762434b116d1beeb34fd4d0c3e9848f24f) Thanks [@Fupete](https://github.com/Fupete)! - Eight styles no longer read Bootstrap Italia Sass variables due to be removed or made private there (`$transfer-*`, `$card-shadow`, `$dropdown-menu-animation-speed`, `$gray-disabled`, `$neutral-2`): the transfer border and header icon now read `--bsi-color-border-subtle`, the others carry the value. No visual change.

- Updated dependencies [[`504e042`](https://github.com/italia/dev-kit-italia/commit/504e042a1c1ba57246dfbfeb79a2596c07f8e759)]:
  - @italia/card@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9

### `checkbox`

### Patch Changes

- [#630](https://github.com/italia/dev-kit-italia/pull/630) [`fcdafb4`](https://github.com/italia/dev-kit-italia/commit/fcdafb459551006ccb17f7d7c72f00a90d93959a) Thanks [@Fupete](https://github.com/Fupete)! - Checkbox in a group: the invisible input no longer grows to the full width on focus, so it keeps the box of the control drawn on the right, where screen readers draw their focus outline (italia/bootstrap-italia#1723). The label still grows, so the visible focus ring is unchanged. `it-toggle` inherits the checkbox styles and gets the same fix.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9

### `chip`

### Patch Changes

- [#626](https://github.com/italia/dev-kit-italia/pull/626) [`fd4bae7`](https://github.com/italia/dev-kit-italia/commit/fd4bae71ad387a33b19c7a502153d9b29e1002d1) Thanks [@Fupete](https://github.com/Fupete)! - The placeholder shown before `it-chip` is defined reads the Bootstrap Italia tokens (`--bsi-spacing-*`, `--bsi-font-weight-solid`) instead of Design Tokens Italia variables directly. Same values.

- Updated dependencies []:
  - @italia/avatar@1.0.0-beta.9
  - @italia/button@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `dev-kit-italia`

### Patch Changes

- [#635](https://github.com/italia/dev-kit-italia/pull/635) [`f9e28a4`](https://github.com/italia/dev-kit-italia/commit/f9e28a473e0708877c307cce3791207e81a93753) Thanks [@Fupete](https://github.com/Fupete)! - Carousel, timeline and transfer no longer read the Bootstrap Italia Sass variable `$v-gap`, which is removed there: margins, paddings and gaps read the `--bsi-spacing-*` token with the same value, sizes and positions carry their value. The accordion focus rule no longer reads `--bsi-accordion-btn-focus-box-shadow`, a property with no effect that Bootstrap Italia removes. No visual change.

- [#612](https://github.com/italia/dev-kit-italia/pull/612) [`8082240`](https://github.com/italia/dev-kit-italia/commit/80822408ef3831ee2f3e487e4e35f3440fa40d27) Thanks [@Fupete](https://github.com/Fupete)! - Restore `styles-for-migration.css`, missing from the package since 1.0.0-beta.5: the full Bootstrap Italia stylesheet forwarded `components/card-old`, removed from Bootstrap Italia, and the Sass error did not stop the build. The build now fails on Sass errors.

- [#626](https://github.com/italia/dev-kit-italia/pull/626) [`9f67f25`](https://github.com/italia/dev-kit-italia/commit/9f67f25b59288ceecc51b56ecdb6185a4abe85f5) Thanks [@Fupete](https://github.com/Fupete)! - The `.go-back` link reads `--bsi-font-size-3` and `--bsi-spacing-xxs` instead of Design Tokens Italia variables directly. Same values.

- [#636](https://github.com/italia/dev-kit-italia/pull/636) [`f14cb4b`](https://github.com/italia/dev-kit-italia/commit/f14cb4b6824e1b770123cfa8971ded1aa31d8c89) Thanks [@Fupete](https://github.com/Fupete)! - **Breaking:** the `modal-header-theme` attribute of `it-header` takes `primary` instead of `dark` for the mobile modal header on the primary color background (class `modal-header-theme-primary` instead of `modal-header-theme-dark`). `dark` is no longer accepted: replace `modal-header-theme="dark"` with `modal-header-theme="primary"`. `light` is unchanged.

- [#617](https://github.com/italia/dev-kit-italia/pull/617) [`2665a37`](https://github.com/italia/dev-kit-italia/commit/2665a3762434b116d1beeb34fd4d0c3e9848f24f) Thanks [@Fupete](https://github.com/Fupete)! - Eight styles no longer read Bootstrap Italia Sass variables due to be removed or made private there (`$transfer-*`, `$card-shadow`, `$dropdown-menu-animation-speed`, `$gray-disabled`, `$neutral-2`): the transfer border and header icon now read `--bsi-color-border-subtle`, the others carry the value. No visual change.

- Updated dependencies [[`2c1e184`](https://github.com/italia/dev-kit-italia/commit/2c1e184974bb2dd731b9a1599ca983a3f9125612), [`0e4e10b`](https://github.com/italia/dev-kit-italia/commit/0e4e10b6c01b3094aa209b199785ba75782473e6), [`f9e28a4`](https://github.com/italia/dev-kit-italia/commit/f9e28a473e0708877c307cce3791207e81a93753), [`30c7777`](https://github.com/italia/dev-kit-italia/commit/30c77770df2ca26e7a8b042ba7748d2e09ee9d1b), [`9f833ac`](https://github.com/italia/dev-kit-italia/commit/9f833ac5bf4272bf931c67c8c6605974617e1698), [`3f1f104`](https://github.com/italia/dev-kit-italia/commit/3f1f104d988b909bbb4990a6b999ffbf0455b4c8), [`504e042`](https://github.com/italia/dev-kit-italia/commit/504e042a1c1ba57246dfbfeb79a2596c07f8e759), [`39c913a`](https://github.com/italia/dev-kit-italia/commit/39c913ae6c8aee7d991989858ef8079af3922d5e), [`fcdafb4`](https://github.com/italia/dev-kit-italia/commit/fcdafb459551006ccb17f7d7c72f00a90d93959a), [`fd4bae7`](https://github.com/italia/dev-kit-italia/commit/fd4bae71ad387a33b19c7a502153d9b29e1002d1), [`83901f1`](https://github.com/italia/dev-kit-italia/commit/83901f1e7f35f2963e2a4927f1daf3fc9ffee0fe), [`f3bcd8c`](https://github.com/italia/dev-kit-italia/commit/f3bcd8c2a06bba4cd11d39fa619a6cda53286b36), [`7dd414c`](https://github.com/italia/dev-kit-italia/commit/7dd414c01d1135f4104305580edc65830c5e5c55), [`45ccbaa`](https://github.com/italia/dev-kit-italia/commit/45ccbaad7357b7dcc4ac9d6f2ea8a4d0233c7bad), [`471681f`](https://github.com/italia/dev-kit-italia/commit/471681f48bb3d68fd881235b8cdbaf6623e820c5), [`2a9a210`](https://github.com/italia/dev-kit-italia/commit/2a9a210a8606bfc284b38d011584f4f4d2aceeba), [`9b24e5d`](https://github.com/italia/dev-kit-italia/commit/9b24e5dbedfbef6c7836e89a2cf6b45553eec4ee), [`82e7eb2`](https://github.com/italia/dev-kit-italia/commit/82e7eb28ad5995e490fcf01898fabc833e3ef853), [`40b1aa2`](https://github.com/italia/dev-kit-italia/commit/40b1aa290488e0d593254dbd2b533d536646af81), [`f14cb4b`](https://github.com/italia/dev-kit-italia/commit/f14cb4b6824e1b770123cfa8971ded1aa31d8c89), [`30f5a40`](https://github.com/italia/dev-kit-italia/commit/30f5a40a36ec70495449f743f1e6b912a9ed2f12), [`db7800f`](https://github.com/italia/dev-kit-italia/commit/db7800f8d28ec57459619eaddf87bb95fe355ce9), [`8ee54ae`](https://github.com/italia/dev-kit-italia/commit/8ee54ae37245875e6b5c8e662840f3a7434546da), [`ded268f`](https://github.com/italia/dev-kit-italia/commit/ded268fb30bc3b20fab865f35899e1ca7c03f6d4), [`d59645a`](https://github.com/italia/dev-kit-italia/commit/d59645a5f6530cad72ae9034d323a14dafa52328), [`7ded731`](https://github.com/italia/dev-kit-italia/commit/7ded731684078b184dcab36365d381c504b16ac2), [`2665a37`](https://github.com/italia/dev-kit-italia/commit/2665a3762434b116d1beeb34fd4d0c3e9848f24f), [`c1ca5b4`](https://github.com/italia/dev-kit-italia/commit/c1ca5b4e3cb4f079db43916b52546072b0bd6e03), [`4c0da40`](https://github.com/italia/dev-kit-italia/commit/4c0da40c82263b23946a4687ea85334587682ea8), [`2f3df5d`](https://github.com/italia/dev-kit-italia/commit/2f3df5d0269fb73eae53a815ac481df7ec07d296), [`4b409f9`](https://github.com/italia/dev-kit-italia/commit/4b409f9e3746ce62f657453085dcbfb6dc84d928), [`e787ef1`](https://github.com/italia/dev-kit-italia/commit/e787ef17aa3d8dfcf75714b79f791f0b3e189729), [`284327f`](https://github.com/italia/dev-kit-italia/commit/284327fb15f368fadd5f88909885d4ad6cb378c5), [`721b6a5`](https://github.com/italia/dev-kit-italia/commit/721b6a5ec74ec2c4e8d1fe9125bd731d93bc716e), [`98ea1e7`](https://github.com/italia/dev-kit-italia/commit/98ea1e70a483ef47da09e6ac2db4089dc6aa8202), [`dcf42d4`](https://github.com/italia/dev-kit-italia/commit/dcf42d4bf78c773784ed53295aaf5ca5e1e682e5)]:
  - @italia/breadcrumbs@1.0.0-beta.9
  - @italia/dimmer@1.0.0-beta.9
  - @italia/header@1.0.0-beta.9
  - @italia/progress@1.0.0-beta.9
  - @italia/accordion@1.0.0-beta.9
  - @italia/carousel@1.0.0-beta.9
  - @italia/timeline@1.0.0-beta.9
  - @italia/transfer@1.0.0-beta.9
  - @italia/callout@1.0.0-beta.9
  - @italia/card@1.0.0-beta.9
  - @italia/checkbox@1.0.0-beta.9
  - @italia/chip@1.0.0-beta.9
  - @italia/dropdown@1.0.0-beta.9
  - @italia/popover@1.0.0-beta.9
  - @italia/input@1.0.0-beta.9
  - @italia/megamenu@1.0.0-beta.9
  - @italia/modal@1.0.0-beta.9
  - @italia/notification@1.0.0-beta.9
  - @italia/pagination@1.0.0-beta.9
  - @italia/radio@1.0.0-beta.9
  - @italia/rating@1.0.0-beta.9
  - @italia/tabs@1.0.0-beta.9
  - @italia/toolbar@1.0.0-beta.9
  - @italia/alert@1.0.0-beta.9
  - @italia/autocomplete@1.0.0-beta.9
  - @italia/avatar@1.0.0-beta.9
  - @italia/back@1.0.0-beta.9
  - @italia/back-to-top@1.0.0-beta.9
  - @italia/bottom-nav@1.0.0-beta.9
  - @italia/button@1.0.0-beta.9
  - @italia/collapse@1.0.0-beta.9
  - @italia/forward@1.0.0-beta.9
  - @italia/hero@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9
  - @italia/navscroll@1.0.0-beta.9
  - @italia/section@1.0.0-beta.9
  - @italia/select@1.0.0-beta.9
  - @italia/skiplinks@1.0.0-beta.9
  - @italia/stepper@1.0.0-beta.9
  - @italia/sticky@1.0.0-beta.9
  - @italia/toggle@1.0.0-beta.9
  - @italia/thumbnav@1.0.0-beta.9
  - @italia/tooltip@1.0.0-beta.9
  - @italia/upload@1.0.0-beta.9
  - @italia/video@1.0.0-beta.9

### `dimmer`

### Patch Changes

- [#631](https://github.com/italia/dev-kit-italia/pull/631) [`0e4e10b`](https://github.com/italia/dev-kit-italia/commit/0e4e10b6c01b3094aa209b199785ba75782473e6) Thanks [@Fupete](https://github.com/Fupete)! - Ready for the Bootstrap Italia color utilities on the tokens (italia/bootstrap-italia#1651): the dimmer variants and the separator of the header modal navigation read the semantic tokens instead of the `--bsi-primary-rgb`, `--bsi-dark-rgb` and `--bsi-300` properties, which Bootstrap Italia removes; `it-progress` with `color="info"` renders the bar with `bg-secondary`, the main name of the `info` alias. No visual change.

- [#626](https://github.com/italia/dev-kit-italia/pull/626) [`83901f1`](https://github.com/italia/dev-kit-italia/commit/83901f1e7f35f2963e2a4927f1daf3fc9ffee0fe) Thanks [@Fupete](https://github.com/Fupete)! - The gap between the dimmer buttons reads `--bsi-spacing-xxs` instead of the Design Tokens Italia `--it-spacing-2x`. Same value (8px).

- Updated dependencies []:
  - @italia/button@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

### `dropdown`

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

### `forward`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-beta.9

### `header`

### Patch Changes

- [#631](https://github.com/italia/dev-kit-italia/pull/631) [`0e4e10b`](https://github.com/italia/dev-kit-italia/commit/0e4e10b6c01b3094aa209b199785ba75782473e6) Thanks [@Fupete](https://github.com/Fupete)! - Ready for the Bootstrap Italia color utilities on the tokens (italia/bootstrap-italia#1651): the dimmer variants and the separator of the header modal navigation read the semantic tokens instead of the `--bsi-primary-rgb`, `--bsi-dark-rgb` and `--bsi-300` properties, which Bootstrap Italia removes; `it-progress` with `color="info"` renders the bar with `bg-secondary`, the main name of the `info` alias. No visual change.

- [#636](https://github.com/italia/dev-kit-italia/pull/636) [`f14cb4b`](https://github.com/italia/dev-kit-italia/commit/f14cb4b6824e1b770123cfa8971ded1aa31d8c89) Thanks [@Fupete](https://github.com/Fupete)! - **Breaking:** the `modal-header-theme` attribute of `it-header` takes `primary` instead of `dark` for the mobile modal header on the primary color background (class `modal-header-theme-primary` instead of `modal-header-theme-dark`). `dark` is no longer accepted: replace `modal-header-theme="dark"` with `modal-header-theme="primary"`. `light` is unchanged.

- Updated dependencies [[`f3bcd8c`](https://github.com/italia/dev-kit-italia/commit/f3bcd8c2a06bba4cd11d39fa619a6cda53286b36), [`7dd414c`](https://github.com/italia/dev-kit-italia/commit/7dd414c01d1135f4104305580edc65830c5e5c55), [`45ccbaa`](https://github.com/italia/dev-kit-italia/commit/45ccbaad7357b7dcc4ac9d6f2ea8a4d0233c7bad), [`471681f`](https://github.com/italia/dev-kit-italia/commit/471681f48bb3d68fd881235b8cdbaf6623e820c5), [`82e7eb2`](https://github.com/italia/dev-kit-italia/commit/82e7eb28ad5995e490fcf01898fabc833e3ef853), [`40b1aa2`](https://github.com/italia/dev-kit-italia/commit/40b1aa290488e0d593254dbd2b533d536646af81), [`30f5a40`](https://github.com/italia/dev-kit-italia/commit/30f5a40a36ec70495449f743f1e6b912a9ed2f12), [`2665a37`](https://github.com/italia/dev-kit-italia/commit/2665a3762434b116d1beeb34fd4d0c3e9848f24f)]:
  - @italia/dropdown@1.0.0-beta.9
  - @italia/modal@1.0.0-beta.9
  - @italia/button@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

### `hero`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `input`

### Patch Changes

- [`2a9a210`](https://github.com/italia/dev-kit-italia/commit/2a9a210a8606bfc284b38d011584f4f4d2aceeba) Thanks [@Fupete](https://github.com/Fupete)! - The `bg-danger`, `bg-warning` and `bg-success` utilities of the password strength meter read `--bsi-color-background-danger`, `-warning` and `-success` instead of the Bootstrap Italia `$danger`, `$warning` and `$success` Sass variables. Same colors; Bootstrap Italia 3 removes `$warning`.

- [`9b24e5d`](https://github.com/italia/dev-kit-italia/commit/9b24e5dbedfbef6c7836e89a2cf6b45553eec4ee) Thanks [@Fupete](https://github.com/Fupete)! - The `bg-muted` utility of the password strength meter reads `--bsi-color-background-muted` instead of the Bootstrap Italia `$color-background-muted` Sass variable. Same color.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

### `megamenu`

### Patch Changes

- [#627](https://github.com/italia/dev-kit-italia/pull/627) [`82e7eb2`](https://github.com/italia/dev-kit-italia/commit/82e7eb28ad5995e490fcf01898fabc833e3ef853) Thanks [@Fupete](https://github.com/Fupete)! - With the default list role the megamenu trigger has `aria-haspopup="false"`, as in the dropdown, instead of announcing an application menu. The dropdown no longer sets `aria-orientation` on the `list` role with `full-width`, where it is not allowed; menu, listbox and tree keep `horizontal` with `full-width`.

- Updated dependencies [[`f3bcd8c`](https://github.com/italia/dev-kit-italia/commit/f3bcd8c2a06bba4cd11d39fa619a6cda53286b36), [`7dd414c`](https://github.com/italia/dev-kit-italia/commit/7dd414c01d1135f4104305580edc65830c5e5c55), [`45ccbaa`](https://github.com/italia/dev-kit-italia/commit/45ccbaad7357b7dcc4ac9d6f2ea8a4d0233c7bad), [`471681f`](https://github.com/italia/dev-kit-italia/commit/471681f48bb3d68fd881235b8cdbaf6623e820c5), [`82e7eb2`](https://github.com/italia/dev-kit-italia/commit/82e7eb28ad5995e490fcf01898fabc833e3ef853), [`2665a37`](https://github.com/italia/dev-kit-italia/commit/2665a3762434b116d1beeb34fd4d0c3e9848f24f)]:
  - @italia/dropdown@1.0.0-beta.9
  - @italia/button@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

### `modal`

### Patch Changes

- [#626](https://github.com/italia/dev-kit-italia/pull/626) [`40b1aa2`](https://github.com/italia/dev-kit-italia/commit/40b1aa290488e0d593254dbd2b533d536646af81) Thanks [@Fupete](https://github.com/Fupete)! - The header gap of the alert modal reads `--bsi-spacing-xxs` instead of the Design Tokens Italia `--it-spacing-2x`. Same value (8px).

- [`30f5a40`](https://github.com/italia/dev-kit-italia/commit/30f5a40a36ec70495449f743f1e6b912a9ed2f12) Thanks [@Fupete](https://github.com/Fupete)! - The modal reads its z-index from `--bsi-modal-zindex` instead of the Bootstrap Italia `$zindex-modal` Sass variable, so it can be customised like in Bootstrap Italia. Same value (1055).

- Updated dependencies []:
  - @italia/button@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

### `navscroll`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`40b1aa2`](https://github.com/italia/dev-kit-italia/commit/40b1aa290488e0d593254dbd2b533d536646af81), [`30f5a40`](https://github.com/italia/dev-kit-italia/commit/30f5a40a36ec70495449f743f1e6b912a9ed2f12)]:
  - @italia/modal@1.0.0-beta.9
  - @italia/button@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

### `notification`

### Patch Changes

- [`db7800f`](https://github.com/italia/dev-kit-italia/commit/db7800f8d28ec57459619eaddf87bb95fe355ce9) Thanks [@Fupete](https://github.com/Fupete)! - The close button icon of the notification reads `--bsi-icon-secondary` and, on hover, `--bsi-icon-primary` instead of the Bootstrap Italia `$icon-*` Sass variables, so it follows the icon tokens when they are customised.

- [#626](https://github.com/italia/dev-kit-italia/pull/626) [`8ee54ae`](https://github.com/italia/dev-kit-italia/commit/8ee54ae37245875e6b5c8e662840f3a7434546da) Thanks [@Fupete](https://github.com/Fupete)! - The notification z-index is written as `2` instead of reading `--bsi-notification-z-index`, which does not exist. No visual change.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9

### `pagination`

### Patch Changes

- [`ded268f`](https://github.com/italia/dev-kit-italia/commit/ded268fb30bc3b20fab865f35899e1ca7c03f6d4) Thanks [@Fupete](https://github.com/Fupete)! - The pagination no longer reads the Bootstrap Italia `$pagination-*` Sass variables: the font size reads `--bsi-pagination-font-size` without the Sass fallback, the link transition is written in Dev Kit, and the rounded corners of the first and last item no longer depend on a Sass condition. No visual change.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `popover`

### Patch Changes

- [#629](https://github.com/italia/dev-kit-italia/pull/629) [`471681f`](https://github.com/italia/dev-kit-italia/commit/471681f48bb3d68fd881235b8cdbaf6623e820c5) Thanks [@Fupete](https://github.com/Fupete)! - Dropdown, side placements: the arrow points at the middle of the trigger again. With `right-start` and `left-start` the panel rises until the arrow sits 30px from its top edge, where Bootstrap Italia draws the notch of `.dropend` and `.dropstart`: 6px next to a button, 18px next to the one-line `link` trigger. Before, the arrow sat 10px below the middle of a button and further down next to the `link` trigger, because the popover still added a 10px shift that compensated an open animation no longer applied. The other placements keep the panel on the trigger's axis.

- Updated dependencies []:
  - @italia/button@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9

### `progress`

### Patch Changes

- [#631](https://github.com/italia/dev-kit-italia/pull/631) [`0e4e10b`](https://github.com/italia/dev-kit-italia/commit/0e4e10b6c01b3094aa209b199785ba75782473e6) Thanks [@Fupete](https://github.com/Fupete)! - Ready for the Bootstrap Italia color utilities on the tokens (italia/bootstrap-italia#1651): the dimmer variants and the separator of the header modal navigation read the semantic tokens instead of the `--bsi-primary-rgb`, `--bsi-dark-rgb` and `--bsi-300` properties, which Bootstrap Italia removes; `it-progress` with `color="info"` renders the bar with `bg-secondary`, the main name of the `info` alias. No visual change.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `radio`

### Patch Changes

- [#626](https://github.com/italia/dev-kit-italia/pull/626) [`d59645a`](https://github.com/italia/dev-kit-italia/commit/d59645a5f6530cad72ae9034d323a14dafa52328) Thanks [@Fupete](https://github.com/Fupete)! - Removed three radio selectors that could never match. No visual change.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `rating`

### Patch Changes

- [#626](https://github.com/italia/dev-kit-italia/pull/626) [`7ded731`](https://github.com/italia/dev-kit-italia/commit/7ded731684078b184dcab36365d381c504b16ac2) Thanks [@Fupete](https://github.com/Fupete)! - Removed a placeholder selector that could never match. No visual change.

- Updated dependencies [[`d59645a`](https://github.com/italia/dev-kit-italia/commit/d59645a5f6530cad72ae9034d323a14dafa52328)]:
  - @italia/radio@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `stepper`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `tabs`

### Patch Changes

- [#637](https://github.com/italia/dev-kit-italia/pull/637) [`c1ca5b4`](https://github.com/italia/dev-kit-italia/commit/c1ca5b4e3cb4f079db43916b52546072b0bd6e03) Thanks [@Fupete](https://github.com/Fupete)! - The card variant of `it-tabs` now reads `--bsi-tab-border-width-cards` and `--bsi-tab-border-color-cards`, as Bootstrap Italia does: the border of the tabs and the line under the tab list follow them. The two properties were declared on `it-tab` but never read. Defaults unchanged (`1px`, `--bsi-color-border-subtle`); set them on `it-tabs::part(tablist)`.

- [#637](https://github.com/italia/dev-kit-italia/pull/637) [`4c0da40`](https://github.com/italia/dev-kit-italia/commit/4c0da40c82263b23946a4687ea85334587682ea8) Thanks [@Fupete](https://github.com/Fupete)! - Restored the line under the tab list of the card variant of `it-tabs`, as in Bootstrap Italia: a Bootstrap Italia rule on `.nav-tabs.nav-tabs-cards` set its width to 0.

- [#626](https://github.com/italia/dev-kit-italia/pull/626) [`2f3df5d`](https://github.com/italia/dev-kit-italia/commit/2f3df5d0269fb73eae53a815ac481df7ec07d296) Thanks [@Fupete](https://github.com/Fupete)! - On mobile the tab icons read `--bsi-icon-size-s` (24px) instead of `--bsi-spacing-lg`, which does not exist. Same size with the default font size.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9

### `thumbnav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `timeline`

### Patch Changes

- [#635](https://github.com/italia/dev-kit-italia/pull/635) [`f9e28a4`](https://github.com/italia/dev-kit-italia/commit/f9e28a473e0708877c307cce3791207e81a93753) Thanks [@Fupete](https://github.com/Fupete)! - Carousel, timeline and transfer no longer read the Bootstrap Italia Sass variable `$v-gap`, which is removed there: margins, paddings and gaps read the `--bsi-spacing-*` token with the same value, sizes and positions carry their value. The accordion focus rule no longer reads `--bsi-accordion-btn-focus-box-shadow`, a property with no effect that Bootstrap Italia removes. No visual change.

- [#617](https://github.com/italia/dev-kit-italia/pull/617) [`2665a37`](https://github.com/italia/dev-kit-italia/commit/2665a3762434b116d1beeb34fd4d0c3e9848f24f) Thanks [@Fupete](https://github.com/Fupete)! - Eight styles no longer read Bootstrap Italia Sass variables due to be removed or made private there (`$transfer-*`, `$card-shadow`, `$dropdown-menu-animation-speed`, `$gray-disabled`, `$neutral-2`): the transfer border and header icon now read `--bsi-color-border-subtle`, the others carry the value. No visual change.

- [#623](https://github.com/italia/dev-kit-italia/pull/623) [`4b409f9`](https://github.com/italia/dev-kit-italia/commit/4b409f9e3746ce62f657453085dcbfb6dc84d928) Thanks [@Fupete](https://github.com/Fupete)! - The timeline content padding uses the same spacing tokens as Bootstrap Italia (`--bsi-spacing-s` and `--bsi-spacing-xl`): 16px instead of 18px on three sides, 40px unchanged.

- [`e787ef1`](https://github.com/italia/dev-kit-italia/commit/e787ef17aa3d8dfcf75714b79f791f0b3e189729) Thanks [@Fupete](https://github.com/Fupete)! - The timeline points read the font family from `--bsi-font-sans` instead of the Bootstrap Italia `$font-family-sans-serif` Sass variable, so they follow the font token when it is customised. The token has no Geneva, Tahoma, sans-serif fallback: they are used only if Titillium Web is not loaded.

- [`284327f`](https://github.com/italia/dev-kit-italia/commit/284327fb15f368fadd5f88909885d4ad6cb378c5) Thanks [@Fupete](https://github.com/Fupete)! - The timeline no longer reads the Bootstrap Italia `$timeline-*` Sass variables: the pin, line and padding values read the same tokens Bootstrap Italia uses (`--bsi-spacing-xs`, `--bsi-border-thick`, `--bsi-border-broad`, `--bsi-color-background-inverse`, `--bsi-color-background-primary-deep`) or carry the same value. No visual change.

- [#632](https://github.com/italia/dev-kit-italia/pull/632) [`721b6a5`](https://github.com/italia/dev-kit-italia/commit/721b6a5ec74ec2c4e8d1fe9125bd731d93bc716e) Thanks [@Fupete](https://github.com/Fupete)! - On desktop the pin text of the timeline reads `--bsi-font-size-3` (16px) instead of the Bootstrap Italia `$font-size-base` Sass variable (1rem), as Bootstrap Italia does. Same size with the default browser font size; Bootstrap Italia 3 removes `$font-size-base`.

- [#626](https://github.com/italia/dev-kit-italia/pull/626) [`98ea1e7`](https://github.com/italia/dev-kit-italia/commit/98ea1e70a483ef47da09e6ac2db4089dc6aa8202) Thanks [@Fupete](https://github.com/Fupete)! - The timeline pin reads the inverse tokens (`--bsi-color-background-inverse`, `--bsi-color-text-inverse`, `--bsi-icon-inverse`) instead of `--bsi-color-white`, which does not exist. Same white, no visual change.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `toggle`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`fcdafb4`](https://github.com/italia/dev-kit-italia/commit/fcdafb459551006ccb17f7d7c72f00a90d93959a)]:
  - @italia/checkbox@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9

### `toolbar`

### Patch Changes

- [#626](https://github.com/italia/dev-kit-italia/pull/626) [`dcf42d4`](https://github.com/italia/dev-kit-italia/commit/dcf42d4bf78c773784ed53295aaf5ca5e1e682e5) Thanks [@Fupete](https://github.com/Fupete)! - Removed a commented-out caret block that referenced `--bsi-toolbar-dropdown-caret-color`, which does not exist. No change in the compiled CSS.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9

### `tooltip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9

### `transfer`

### Patch Changes

- [#635](https://github.com/italia/dev-kit-italia/pull/635) [`f9e28a4`](https://github.com/italia/dev-kit-italia/commit/f9e28a473e0708877c307cce3791207e81a93753) Thanks [@Fupete](https://github.com/Fupete)! - Carousel, timeline and transfer no longer read the Bootstrap Italia Sass variable `$v-gap`, which is removed there: margins, paddings and gaps read the `--bsi-spacing-*` token with the same value, sizes and positions carry their value. The accordion focus rule no longer reads `--bsi-accordion-btn-focus-box-shadow`, a property with no effect that Bootstrap Italia removes. No visual change.

- [#617](https://github.com/italia/dev-kit-italia/pull/617) [`2665a37`](https://github.com/italia/dev-kit-italia/commit/2665a3762434b116d1beeb34fd4d0c3e9848f24f) Thanks [@Fupete](https://github.com/Fupete)! - Eight styles no longer read Bootstrap Italia Sass variables due to be removed or made private there (`$transfer-*`, `$card-shadow`, `$dropdown-menu-animation-speed`, `$gray-disabled`, `$neutral-2`): the transfer border and header icon now read `--bsi-color-border-subtle`, the others carry the value. No visual change.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

### `upload`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`0e4e10b`](https://github.com/italia/dev-kit-italia/commit/0e4e10b6c01b3094aa209b199785ba75782473e6)]:
  - @italia/progress@1.0.0-beta.9
  - @italia/avatar@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

### `video`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`fcdafb4`](https://github.com/italia/dev-kit-italia/commit/fcdafb459551006ccb17f7d7c72f00a90d93959a)]:
  - @italia/checkbox@1.0.0-beta.9
  - @italia/button@1.0.0-beta.9
  - @italia/globals@1.0.0-beta.9
  - @italia/i18n@1.0.0-beta.9
  - @italia/icon@1.0.0-beta.9

## 1.0.0-beta.8

### `accordion`

### Patch Changes

- [#601](https://github.com/italia/dev-kit-italia/pull/601) [`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1) Thanks [@Fupete](https://github.com/Fupete)! - Focus rings now read the bootstrap-italia `--bsi-focus-*` custom properties (inner and outer ring color and width) instead of the Sass variables `$focus-outline-color-in`/`-out`, which bootstrap-italia removes, and of values written by hand. Tabs use the inset ring of bootstrap-italia (3px outer ring on the edge, 2px inner ring inside) with colors swapped and full opacity on `.nav-dark`. The callout toggle read a custom property that does not exist (`--bsi-focus-outline-color`) and now reads the outer ring color. Requires the bootstrap-italia version that adds the `--bsi-focus-*` properties.

- Updated dependencies []:
  - @italia/button@1.0.0-beta.8
  - @italia/collapse@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8

### `alert`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8

### `avatar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8

### `back`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `bottom-nav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8
  - @italia/sticky@1.0.0-beta.8

### `breadcrumbs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `callout`

### Patch Changes

- [#601](https://github.com/italia/dev-kit-italia/pull/601) [`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1) Thanks [@Fupete](https://github.com/Fupete)! - Focus rings now read the bootstrap-italia `--bsi-focus-*` custom properties (inner and outer ring color and width) instead of the Sass variables `$focus-outline-color-in`/`-out`, which bootstrap-italia removes, and of values written by hand. Tabs use the inset ring of bootstrap-italia (3px outer ring on the edge, 2px inner ring inside) with colors swapped and full opacity on `.nav-dark`. The callout toggle read a custom property that does not exist (`--bsi-focus-outline-color`) and now reads the outer ring color. Requires the bootstrap-italia version that adds the `--bsi-focus-*` properties.

- Updated dependencies []:
  - @italia/collapse@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8

### `card`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `carousel`

### Patch Changes

- [#601](https://github.com/italia/dev-kit-italia/pull/601) [`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1) Thanks [@Fupete](https://github.com/Fupete)! - Focus rings now read the bootstrap-italia `--bsi-focus-*` custom properties (inner and outer ring color and width) instead of the Sass variables `$focus-outline-color-in`/`-out`, which bootstrap-italia removes, and of values written by hand. Tabs use the inset ring of bootstrap-italia (3px outer ring on the edge, 2px inner ring inside) with colors swapped and full opacity on `.nav-dark`. The callout toggle read a custom property that does not exist (`--bsi-focus-outline-color`) and now reads the outer ring color. Requires the bootstrap-italia version that adds the `--bsi-focus-*` properties.

- Updated dependencies []:
  - @italia/card@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8

### `checkbox`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8

### `chip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-beta.8
  - @italia/button@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `dev-kit-italia`

### Patch Changes

- [#611](https://github.com/italia/dev-kit-italia/pull/611) [`35efdcb`](https://github.com/italia/dev-kit-italia/commit/35efdcb28425e2d545c53da0f36a9afc7ba82423) Thanks [@Fupete](https://github.com/Fupete)! - Update bootstrap-italia to v3.0.0-beta.9. It includes breaking changes that reach Dev Kit Italia: Sass focus variables removed, renamed `--bsi-*` custom properties (state properties, dropdown notch), removed classes and tokens. See the [bootstrap-italia release notes](https://github.com/italia/bootstrap-italia/releases/tag/v3.0.0-beta.9).

- [#601](https://github.com/italia/dev-kit-italia/pull/601) [`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1) Thanks [@Fupete](https://github.com/Fupete)! - Focus rings now read the bootstrap-italia `--bsi-focus-*` custom properties (inner and outer ring color and width) instead of the Sass variables `$focus-outline-color-in`/`-out`, which bootstrap-italia removes, and of values written by hand. Tabs use the inset ring of bootstrap-italia (3px outer ring on the edge, 2px inner ring inside) with colors swapped and full opacity on `.nav-dark`. The callout toggle read a custom property that does not exist (`--bsi-focus-outline-color`) and now reads the outer ring color. Requires the bootstrap-italia version that adds the `--bsi-focus-*` properties.

- Updated dependencies [[`6c808b5`](https://github.com/italia/dev-kit-italia/commit/6c808b56981f4efc9313a8c0902a0c42c9fab43e), [`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1), [`eda6782`](https://github.com/italia/dev-kit-italia/commit/eda6782c9afc8eb58a0f670ada558fb7a6c03a97)]:
  - @italia/dropdown@1.0.0-beta.8
  - @italia/megamenu@1.0.0-beta.8
  - @italia/accordion@1.0.0-beta.8
  - @italia/callout@1.0.0-beta.8
  - @italia/carousel@1.0.0-beta.8
  - @italia/header@1.0.0-beta.8
  - @italia/pagination@1.0.0-beta.8
  - @italia/radio@1.0.0-beta.8
  - @italia/rating@1.0.0-beta.8
  - @italia/tabs@1.0.0-beta.8
  - @italia/transfer@1.0.0-beta.8
  - @italia/upload@1.0.0-beta.8
  - @italia/input@1.0.0-beta.8
  - @italia/alert@1.0.0-beta.8
  - @italia/autocomplete@1.0.0-beta.8
  - @italia/avatar@1.0.0-beta.8
  - @italia/back@1.0.0-beta.8
  - @italia/back-to-top@1.0.0-beta.8
  - @italia/bottom-nav@1.0.0-beta.8
  - @italia/breadcrumbs@1.0.0-beta.8
  - @italia/button@1.0.0-beta.8
  - @italia/card@1.0.0-beta.8
  - @italia/checkbox@1.0.0-beta.8
  - @italia/chip@1.0.0-beta.8
  - @italia/collapse@1.0.0-beta.8
  - @italia/dimmer@1.0.0-beta.8
  - @italia/forward@1.0.0-beta.8
  - @italia/hero@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8
  - @italia/modal@1.0.0-beta.8
  - @italia/navscroll@1.0.0-beta.8
  - @italia/notification@1.0.0-beta.8
  - @italia/popover@1.0.0-beta.8
  - @italia/progress@1.0.0-beta.8
  - @italia/section@1.0.0-beta.8
  - @italia/select@1.0.0-beta.8
  - @italia/skiplinks@1.0.0-beta.8
  - @italia/stepper@1.0.0-beta.8
  - @italia/sticky@1.0.0-beta.8
  - @italia/timeline@1.0.0-beta.8
  - @italia/toggle@1.0.0-beta.8
  - @italia/thumbnav@1.0.0-beta.8
  - @italia/toolbar@1.0.0-beta.8
  - @italia/tooltip@1.0.0-beta.8
  - @italia/video@1.0.0-beta.8

### `dimmer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8

### `dropdown`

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

### `forward`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-beta.8

### `header`

### Patch Changes

- [#601](https://github.com/italia/dev-kit-italia/pull/601) [`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1) Thanks [@Fupete](https://github.com/Fupete)! - Focus rings now read the bootstrap-italia `--bsi-focus-*` custom properties (inner and outer ring color and width) instead of the Sass variables `$focus-outline-color-in`/`-out`, which bootstrap-italia removes, and of values written by hand. Tabs use the inset ring of bootstrap-italia (3px outer ring on the edge, 2px inner ring inside) with colors swapped and full opacity on `.nav-dark`. The callout toggle read a custom property that does not exist (`--bsi-focus-outline-color`) and now reads the outer ring color. Requires the bootstrap-italia version that adds the `--bsi-focus-*` properties.

- Updated dependencies [[`6c808b5`](https://github.com/italia/dev-kit-italia/commit/6c808b56981f4efc9313a8c0902a0c42c9fab43e)]:
  - @italia/dropdown@1.0.0-beta.8
  - @italia/button@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8
  - @italia/modal@1.0.0-beta.8

### `hero`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `input`

### Patch Changes

- [#599](https://github.com/italia/dev-kit-italia/pull/599) [`eda6782`](https://github.com/italia/dev-kit-italia/commit/eda6782c9afc8eb58a0f670ada558fb7a6c03a97) Thanks [@Fupete](https://github.com/Fupete)! - Password toggle: removed the fixed `top` override and made the icon a block, so the toggle follows the positioning of Bootstrap Italia (italia/bootstrap-italia#2019) and stays centered on the field with any font.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8

### `megamenu`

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

### `modal`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8

### `navscroll`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8
  - @italia/modal@1.0.0-beta.8

### `notification`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8

### `pagination`

### Patch Changes

- [#601](https://github.com/italia/dev-kit-italia/pull/601) [`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1) Thanks [@Fupete](https://github.com/Fupete)! - Focus rings now read the bootstrap-italia `--bsi-focus-*` custom properties (inner and outer ring color and width) instead of the Sass variables `$focus-outline-color-in`/`-out`, which bootstrap-italia removes, and of values written by hand. Tabs use the inset ring of bootstrap-italia (3px outer ring on the edge, 2px inner ring inside) with colors swapped and full opacity on `.nav-dark`. The callout toggle read a custom property that does not exist (`--bsi-focus-outline-color`) and now reads the outer ring color. Requires the bootstrap-italia version that adds the `--bsi-focus-*` properties.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `popover`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8

### `progress`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `radio`

### Patch Changes

- [#601](https://github.com/italia/dev-kit-italia/pull/601) [`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1) Thanks [@Fupete](https://github.com/Fupete)! - Focus rings now read the bootstrap-italia `--bsi-focus-*` custom properties (inner and outer ring color and width) instead of the Sass variables `$focus-outline-color-in`/`-out`, which bootstrap-italia removes, and of values written by hand. Tabs use the inset ring of bootstrap-italia (3px outer ring on the edge, 2px inner ring inside) with colors swapped and full opacity on `.nav-dark`. The callout toggle read a custom property that does not exist (`--bsi-focus-outline-color`) and now reads the outer ring color. Requires the bootstrap-italia version that adds the `--bsi-focus-*` properties.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `rating`

### Patch Changes

- [#601](https://github.com/italia/dev-kit-italia/pull/601) [`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1) Thanks [@Fupete](https://github.com/Fupete)! - Focus rings now read the bootstrap-italia `--bsi-focus-*` custom properties (inner and outer ring color and width) instead of the Sass variables `$focus-outline-color-in`/`-out`, which bootstrap-italia removes, and of values written by hand. Tabs use the inset ring of bootstrap-italia (3px outer ring on the edge, 2px inner ring inside) with colors swapped and full opacity on `.nav-dark`. The callout toggle read a custom property that does not exist (`--bsi-focus-outline-color`) and now reads the outer ring color. Requires the bootstrap-italia version that adds the `--bsi-focus-*` properties.

- Updated dependencies [[`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1)]:
  - @italia/radio@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `stepper`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `tabs`

### Patch Changes

- [#601](https://github.com/italia/dev-kit-italia/pull/601) [`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1) Thanks [@Fupete](https://github.com/Fupete)! - Focus rings now read the bootstrap-italia `--bsi-focus-*` custom properties (inner and outer ring color and width) instead of the Sass variables `$focus-outline-color-in`/`-out`, which bootstrap-italia removes, and of values written by hand. Tabs use the inset ring of bootstrap-italia (3px outer ring on the edge, 2px inner ring inside) with colors swapped and full opacity on `.nav-dark`. The callout toggle read a custom property that does not exist (`--bsi-focus-outline-color`) and now reads the outer ring color. Requires the bootstrap-italia version that adds the `--bsi-focus-*` properties.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8

### `thumbnav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `timeline`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `toggle`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/checkbox@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8

### `toolbar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8

### `tooltip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8

### `transfer`

### Patch Changes

- [#601](https://github.com/italia/dev-kit-italia/pull/601) [`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1) Thanks [@Fupete](https://github.com/Fupete)! - Focus rings now read the bootstrap-italia `--bsi-focus-*` custom properties (inner and outer ring color and width) instead of the Sass variables `$focus-outline-color-in`/`-out`, which bootstrap-italia removes, and of values written by hand. Tabs use the inset ring of bootstrap-italia (3px outer ring on the edge, 2px inner ring inside) with colors swapped and full opacity on `.nav-dark`. The callout toggle read a custom property that does not exist (`--bsi-focus-outline-color`) and now reads the outer ring color. Requires the bootstrap-italia version that adds the `--bsi-focus-*` properties.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8

### `upload`

### Patch Changes

- [#601](https://github.com/italia/dev-kit-italia/pull/601) [`030358a`](https://github.com/italia/dev-kit-italia/commit/030358a907dc0529774fa251e57115d48dc6cbe1) Thanks [@Fupete](https://github.com/Fupete)! - Focus rings now read the bootstrap-italia `--bsi-focus-*` custom properties (inner and outer ring color and width) instead of the Sass variables `$focus-outline-color-in`/`-out`, which bootstrap-italia removes, and of values written by hand. Tabs use the inset ring of bootstrap-italia (3px outer ring on the edge, 2px inner ring inside) with colors swapped and full opacity on `.nav-dark`. The callout toggle read a custom property that does not exist (`--bsi-focus-outline-color`) and now reads the outer ring color. Requires the bootstrap-italia version that adds the `--bsi-focus-*` properties.

- Updated dependencies []:
  - @italia/avatar@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8
  - @italia/progress@1.0.0-beta.8

### `video`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.8
  - @italia/checkbox@1.0.0-beta.8
  - @italia/globals@1.0.0-beta.8
  - @italia/i18n@1.0.0-beta.8
  - @italia/icon@1.0.0-beta.8

## 1.0.0-beta.7

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.7
  - @italia/collapse@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

### `alert`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7
  - @italia/i18n@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

### `avatar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7
  - @italia/i18n@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

### `back`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `bottom-nav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7
  - @italia/sticky@1.0.0-beta.7

### `breadcrumbs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `callout`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7

### `card`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `carousel`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/card@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/i18n@1.0.0-beta.7

### `checkbox`

### Patch Changes

- [#578](https://github.com/italia/dev-kit-italia/pull/578) [`c28041f`](https://github.com/italia/dev-kit-italia/commit/c28041f2fcd8abb1ac5372165984e690d3d92ffb) Thanks [@Fupete](https://github.com/Fupete)! - Rimossi gli import di `forms/form-check` di Bootstrap Italia, che sovrascrivevano gli stili v3: niente più sfondo bianco quadrato dietro il cerchio di `it-radio`. Spacing degli inline di `it-checkbox` e `it-radio` allineato a BSI: 24px tra le voci, nessun margine dopo l'ultima, 16px tra le righe che vanno a capo.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7
  - @italia/i18n@1.0.0-beta.7

### `chip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-beta.7
  - @italia/button@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `dev-kit-italia`

### Patch Changes

- [#572](https://github.com/italia/dev-kit-italia/pull/572) [`6052952`](https://github.com/italia/dev-kit-italia/commit/605295289a03497f233c9a5531b83f72c16c5982) Thanks [@Fupete](https://github.com/Fupete)! - Docs: list semantics in Safari/VoiceOver aligned with Bootstrap Italia (Card, Dropdown, List, Modal, Sidebar examples and accessibility notes) (#571)

- [#579](https://github.com/italia/dev-kit-italia/pull/579) [`8717d45`](https://github.com/italia/dev-kit-italia/commit/8717d45fbcbcef5307a0df5135879c35d0d6630a) Thanks [@Fupete](https://github.com/Fupete)! - Anello di focus da tastiera sulla label del pattern .btn-check + label.btn, allineato a Bootstrap Italia.

- Updated dependencies [[`6052952`](https://github.com/italia/dev-kit-italia/commit/605295289a03497f233c9a5531b83f72c16c5982), [`c28041f`](https://github.com/italia/dev-kit-italia/commit/c28041f2fcd8abb1ac5372165984e690d3d92ffb), [`f5b0ce2`](https://github.com/italia/dev-kit-italia/commit/f5b0ce2018d102915276c7c9af88947d3a65b565), [`0a87d67`](https://github.com/italia/dev-kit-italia/commit/0a87d671ff088b3af02ffd9569bc9df0fe77ddef), [`5df652e`](https://github.com/italia/dev-kit-italia/commit/5df652e4063521667eaf983f83d2f9faed4c9cfd), [`6052952`](https://github.com/italia/dev-kit-italia/commit/605295289a03497f233c9a5531b83f72c16c5982), [`150967e`](https://github.com/italia/dev-kit-italia/commit/150967e89aa3f80190e3196cb213b17a23c9a6ad)]:
  - @italia/dropdown@1.0.0-beta.7
  - @italia/checkbox@1.0.0-beta.7
  - @italia/radio@1.0.0-beta.7
  - @italia/rating@1.0.0-beta.7
  - @italia/toggle@1.0.0-beta.7
  - @italia/transfer@1.0.0-beta.7
  - @italia/modal@1.0.0-beta.7
  - @italia/dimmer@1.0.0-beta.7
  - @italia/stepper@1.0.0-beta.7
  - @italia/video@1.0.0-beta.7
  - @italia/accordion@1.0.0-beta.7
  - @italia/alert@1.0.0-beta.7
  - @italia/autocomplete@1.0.0-beta.7
  - @italia/avatar@1.0.0-beta.7
  - @italia/back@1.0.0-beta.7
  - @italia/back-to-top@1.0.0-beta.7
  - @italia/bottom-nav@1.0.0-beta.7
  - @italia/breadcrumbs@1.0.0-beta.7
  - @italia/button@1.0.0-beta.7
  - @italia/callout@1.0.0-beta.7
  - @italia/card@1.0.0-beta.7
  - @italia/carousel@1.0.0-beta.7
  - @italia/chip@1.0.0-beta.7
  - @italia/collapse@1.0.0-beta.7
  - @italia/forward@1.0.0-beta.7
  - @italia/header@1.0.0-beta.7
  - @italia/hero@1.0.0-beta.7
  - @italia/i18n@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7
  - @italia/input@1.0.0-beta.7
  - @italia/megamenu@1.0.0-beta.7
  - @italia/navscroll@1.0.0-beta.7
  - @italia/notification@1.0.0-beta.7
  - @italia/pagination@1.0.0-beta.7
  - @italia/popover@1.0.0-beta.7
  - @italia/progress@1.0.0-beta.7
  - @italia/section@1.0.0-beta.7
  - @italia/select@1.0.0-beta.7
  - @italia/skiplinks@1.0.0-beta.7
  - @italia/sticky@1.0.0-beta.7
  - @italia/tabs@1.0.0-beta.7
  - @italia/timeline@1.0.0-beta.7
  - @italia/thumbnav@1.0.0-beta.7
  - @italia/toolbar@1.0.0-beta.7
  - @italia/tooltip@1.0.0-beta.7
  - @italia/upload@1.0.0-beta.7

### `dimmer`

### Patch Changes

- [#553](https://github.com/italia/dev-kit-italia/pull/553) [`5df652e`](https://github.com/italia/dev-kit-italia/commit/5df652e4063521667eaf983f83d2f9faed4c9cfd) Thanks [@Fupete](https://github.com/Fupete)! - Apply body font-family/font-size to slotted content

- Updated dependencies []:
  - @italia/button@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

### `dropdown`

### Patch Changes

- [#572](https://github.com/italia/dev-kit-italia/pull/572) [`6052952`](https://github.com/italia/dev-kit-italia/commit/605295289a03497f233c9a5531b83f72c16c5982) Thanks [@Fupete](https://github.com/Fupete)! - Set `role="list"` explicitly on the dropdown `<ul>` when `it-role` is `list`, restoring list semantics in Safari/VoiceOver.

- Updated dependencies []:
  - @italia/button@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7
  - @italia/popover@1.0.0-beta.7

### `forward`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-beta.7

### `header`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`6052952`](https://github.com/italia/dev-kit-italia/commit/605295289a03497f233c9a5531b83f72c16c5982), [`0a87d67`](https://github.com/italia/dev-kit-italia/commit/0a87d671ff088b3af02ffd9569bc9df0fe77ddef)]:
  - @italia/dropdown@1.0.0-beta.7
  - @italia/modal@1.0.0-beta.7
  - @italia/button@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

### `hero`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7
  - @italia/i18n@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

### `megamenu`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`6052952`](https://github.com/italia/dev-kit-italia/commit/605295289a03497f233c9a5531b83f72c16c5982)]:
  - @italia/dropdown@1.0.0-beta.7
  - @italia/button@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

### `modal`

### Patch Changes

- [#563](https://github.com/italia/dev-kit-italia/pull/563) [`0a87d67`](https://github.com/italia/dev-kit-italia/commit/0a87d671ff088b3af02ffd9569bc9df0fe77ddef) Thanks [@Fupete](https://github.com/Fupete)! - Align modal spacing with Bootstrap Italia and UI Kit Italia: the footer `padding-top` override is removed (now handled by Bootstrap Italia per variant), the bottom margin of the last element of the `content` slot is reset, and the popconfirm text stays at 16px on all breakpoints.

- Updated dependencies []:
  - @italia/button@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

### `navscroll`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`0a87d67`](https://github.com/italia/dev-kit-italia/commit/0a87d671ff088b3af02ffd9569bc9df0fe77ddef)]:
  - @italia/modal@1.0.0-beta.7
  - @italia/button@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

### `notification`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7
  - @italia/i18n@1.0.0-beta.7

### `pagination`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `popover`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7

### `progress`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `radio`

### Patch Changes

- [#578](https://github.com/italia/dev-kit-italia/pull/578) [`c28041f`](https://github.com/italia/dev-kit-italia/commit/c28041f2fcd8abb1ac5372165984e690d3d92ffb) Thanks [@Fupete](https://github.com/Fupete)! - Rimossi gli import di `forms/form-check` di Bootstrap Italia, che sovrascrivevano gli stili v3: niente più sfondo bianco quadrato dietro il cerchio di `it-radio`. Spacing degli inline di `it-checkbox` e `it-radio` allineato a BSI: 24px tra le voci, nessun margine dopo l'ultima, 16px tra le righe che vanno a capo.

- [#580](https://github.com/italia/dev-kit-italia/pull/580) [`f5b0ce2`](https://github.com/italia/dev-kit-italia/commit/f5b0ce2018d102915276c7c9af88947d3a65b565) Thanks [@Fupete](https://github.com/Fupete)! - Pallino di it-radio centrato anche a posizioni frazionarie, dimensione allineata a UI Kit Italia (12×12).

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `rating`

### Patch Changes

- [#578](https://github.com/italia/dev-kit-italia/pull/578) [`c28041f`](https://github.com/italia/dev-kit-italia/commit/c28041f2fcd8abb1ac5372165984e690d3d92ffb) Thanks [@Fupete](https://github.com/Fupete)! - Rimossi gli import di `forms/form-check` di Bootstrap Italia, che sovrascrivevano gli stili v3: niente più sfondo bianco quadrato dietro il cerchio di `it-radio`. Spacing degli inline di `it-checkbox` e `it-radio` allineato a BSI: 24px tra le voci, nessun margine dopo l'ultima, 16px tra le righe che vanno a capo.

- Updated dependencies [[`c28041f`](https://github.com/italia/dev-kit-italia/commit/c28041f2fcd8abb1ac5372165984e690d3d92ffb), [`f5b0ce2`](https://github.com/italia/dev-kit-italia/commit/f5b0ce2018d102915276c7c9af88947d3a65b565)]:
  - @italia/radio@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/i18n@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7
  - @italia/i18n@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `stepper`

### Patch Changes

- [#572](https://github.com/italia/dev-kit-italia/pull/572) [`6052952`](https://github.com/italia/dev-kit-italia/commit/605295289a03497f233c9a5531b83f72c16c5982) Thanks [@Fupete](https://github.com/Fupete)! - Set `role="list"` explicitly on the header list and on the dots indicator, restoring list semantics in Safari/VoiceOver.

- Updated dependencies []:
  - @italia/button@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/i18n@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `tabs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7
  - @italia/i18n@1.0.0-beta.7

### `thumbnav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `timeline`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `toggle`

### Patch Changes

- [#578](https://github.com/italia/dev-kit-italia/pull/578) [`c28041f`](https://github.com/italia/dev-kit-italia/commit/c28041f2fcd8abb1ac5372165984e690d3d92ffb) Thanks [@Fupete](https://github.com/Fupete)! - Rimossi gli import di `forms/form-check` di Bootstrap Italia, che sovrascrivevano gli stili v3: niente più sfondo bianco quadrato dietro il cerchio di `it-radio`. Spacing degli inline di `it-checkbox` e `it-radio` allineato a BSI: 24px tra le voci, nessun margine dopo l'ultima, 16px tra le righe che vanno a capo.

- Updated dependencies [[`c28041f`](https://github.com/italia/dev-kit-italia/commit/c28041f2fcd8abb1ac5372165984e690d3d92ffb)]:
  - @italia/checkbox@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/i18n@1.0.0-beta.7

### `toolbar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7

### `tooltip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7

### `transfer`

### Patch Changes

- [#578](https://github.com/italia/dev-kit-italia/pull/578) [`c28041f`](https://github.com/italia/dev-kit-italia/commit/c28041f2fcd8abb1ac5372165984e690d3d92ffb) Thanks [@Fupete](https://github.com/Fupete)! - Rimossi gli import di `forms/form-check` di Bootstrap Italia, che sovrascrivevano gli stili v3: niente più sfondo bianco quadrato dietro il cerchio di `it-radio`. Spacing degli inline di `it-checkbox` e `it-radio` allineato a BSI: 24px tra le voci, nessun margine dopo l'ultima, 16px tra le righe che vanno a capo.

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.7
  - @italia/i18n@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

### `upload`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/i18n@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7
  - @italia/progress@1.0.0-beta.7

### `video`

### Patch Changes

- [#557](https://github.com/italia/dev-kit-italia/pull/557) [`150967e`](https://github.com/italia/dev-kit-italia/commit/150967e89aa3f80190e3196cb213b17a23c9a6ad) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed it-video overflowing its container on small screens: the accept overlay (third-party embeds) and the player's 300px min-width are now capped to the available width

- Updated dependencies [[`c28041f`](https://github.com/italia/dev-kit-italia/commit/c28041f2fcd8abb1ac5372165984e690d3d92ffb)]:
  - @italia/checkbox@1.0.0-beta.7
  - @italia/button@1.0.0-beta.7
  - @italia/globals@1.0.0-beta.7
  - @italia/i18n@1.0.0-beta.7
  - @italia/icon@1.0.0-beta.7

## 1.0.0-beta.6

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.6
  - @italia/collapse@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6

### `alert`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6
  - @italia/i18n@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6

### `avatar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6
  - @italia/i18n@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6

### `back`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `bottom-nav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6
  - @italia/sticky@1.0.0-beta.6

### `breadcrumbs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `callout`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6

### `card`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `carousel`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/card@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6
  - @italia/i18n@1.0.0-beta.6

### `checkbox`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6
  - @italia/i18n@1.0.0-beta.6

### `chip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-beta.6
  - @italia/button@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `dev-kit-italia`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`cbe423d`](https://github.com/italia/dev-kit-italia/commit/cbe423d4793ff2916f59ccf00ac2fb2e6d264484)]:
  - @italia/modal@1.0.0-beta.6
  - @italia/accordion@1.0.0-beta.6
  - @italia/alert@1.0.0-beta.6
  - @italia/autocomplete@1.0.0-beta.6
  - @italia/avatar@1.0.0-beta.6
  - @italia/back@1.0.0-beta.6
  - @italia/back-to-top@1.0.0-beta.6
  - @italia/bottom-nav@1.0.0-beta.6
  - @italia/breadcrumbs@1.0.0-beta.6
  - @italia/button@1.0.0-beta.6
  - @italia/callout@1.0.0-beta.6
  - @italia/card@1.0.0-beta.6
  - @italia/carousel@1.0.0-beta.6
  - @italia/checkbox@1.0.0-beta.6
  - @italia/chip@1.0.0-beta.6
  - @italia/collapse@1.0.0-beta.6
  - @italia/dimmer@1.0.0-beta.6
  - @italia/dropdown@1.0.0-beta.6
  - @italia/forward@1.0.0-beta.6
  - @italia/header@1.0.0-beta.6
  - @italia/hero@1.0.0-beta.6
  - @italia/i18n@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6
  - @italia/input@1.0.0-beta.6
  - @italia/megamenu@1.0.0-beta.6
  - @italia/navscroll@1.0.0-beta.6
  - @italia/notification@1.0.0-beta.6
  - @italia/pagination@1.0.0-beta.6
  - @italia/popover@1.0.0-beta.6
  - @italia/progress@1.0.0-beta.6
  - @italia/radio@1.0.0-beta.6
  - @italia/rating@1.0.0-beta.6
  - @italia/section@1.0.0-beta.6
  - @italia/select@1.0.0-beta.6
  - @italia/skiplinks@1.0.0-beta.6
  - @italia/stepper@1.0.0-beta.6
  - @italia/sticky@1.0.0-beta.6
  - @italia/tabs@1.0.0-beta.6
  - @italia/timeline@1.0.0-beta.6
  - @italia/toggle@1.0.0-beta.6
  - @italia/thumbnav@1.0.0-beta.6
  - @italia/toolbar@1.0.0-beta.6
  - @italia/tooltip@1.0.0-beta.6
  - @italia/transfer@1.0.0-beta.6
  - @italia/upload@1.0.0-beta.6
  - @italia/video@1.0.0-beta.6

### `dimmer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6

### `dropdown`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6
  - @italia/popover@1.0.0-beta.6

### `forward`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-beta.6

### `header`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`cbe423d`](https://github.com/italia/dev-kit-italia/commit/cbe423d4793ff2916f59ccf00ac2fb2e6d264484)]:
  - @italia/modal@1.0.0-beta.6
  - @italia/button@1.0.0-beta.6
  - @italia/dropdown@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6

### `hero`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6
  - @italia/i18n@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6

### `megamenu`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.6
  - @italia/dropdown@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6

### `modal`

### Patch Changes

- [`cbe423d`](https://github.com/italia/dev-kit-italia/commit/cbe423d4793ff2916f59ccf00ac2fb2e6d264484) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed focus styles on Safari

- Updated dependencies []:
  - @italia/button@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6

### `navscroll`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`cbe423d`](https://github.com/italia/dev-kit-italia/commit/cbe423d4793ff2916f59ccf00ac2fb2e6d264484)]:
  - @italia/modal@1.0.0-beta.6
  - @italia/button@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6

### `notification`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6
  - @italia/i18n@1.0.0-beta.6

### `pagination`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `popover`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6

### `progress`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `radio`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `rating`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6
  - @italia/i18n@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6
  - @italia/radio@1.0.0-beta.6

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6
  - @italia/i18n@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `stepper`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6
  - @italia/i18n@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `tabs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6
  - @italia/i18n@1.0.0-beta.6

### `thumbnav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `timeline`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `toggle`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/checkbox@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6
  - @italia/i18n@1.0.0-beta.6

### `toolbar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6

### `tooltip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6

### `transfer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.6
  - @italia/i18n@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6

### `upload`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6
  - @italia/i18n@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6
  - @italia/progress@1.0.0-beta.6

### `video`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.6
  - @italia/checkbox@1.0.0-beta.6
  - @italia/globals@1.0.0-beta.6
  - @italia/i18n@1.0.0-beta.6
  - @italia/icon@1.0.0-beta.6

## 1.0.0-beta.5

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.5
  - @italia/collapse@1.0.0-beta.5
  - @italia/globals@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5

### `alert`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5

### `avatar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5

### `back`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `bottom-nav`

### Patch Changes

- [`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd) Thanks [@astagi](https://github.com/astagi)! - fix: disconnected token/property regressions found by the BSI #1888 audit (refs #524)

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5
  - @italia/sticky@1.0.0-beta.5

### `breadcrumbs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `callout`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-beta.5
  - @italia/globals@1.0.0-beta.5

### `card`

### Patch Changes

- [`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd) Thanks [@astagi](https://github.com/astagi)! - fix: disconnected token/property regressions found by the BSI #1888 audit (refs #524)

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `carousel`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd)]:
  - @italia/card@1.0.0-beta.5
  - @italia/globals@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5

### `checkbox`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5

### `chip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-beta.5
  - @italia/button@1.0.0-beta.5
  - @italia/globals@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `dev-kit-italia`

### Patch Changes

- [`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd) Thanks [@astagi](https://github.com/astagi)! - Allineamento a bootstrap-italia#1914: ring di focus inset sulle voci di dropdown e sulla navbar mobile, link heading/footer del megamenu a tutta larghezza

- Updated dependencies [[`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd), [`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd), [`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd)]:
  - @italia/header@1.0.0-beta.5
  - @italia/megamenu@1.0.0-beta.5
  - @italia/bottom-nav@1.0.0-beta.5
  - @italia/card@1.0.0-beta.5
  - @italia/dropdown@1.0.0-beta.5
  - @italia/pagination@1.0.0-beta.5
  - @italia/progress@1.0.0-beta.5
  - @italia/stepper@1.0.0-beta.5
  - @italia/tabs@1.0.0-beta.5
  - @italia/toolbar@1.0.0-beta.5
  - @italia/upload@1.0.0-beta.5
  - @italia/video@1.0.0-beta.5
  - @italia/popover@1.0.0-beta.5
  - @italia/accordion@1.0.0-beta.5
  - @italia/alert@1.0.0-beta.5
  - @italia/autocomplete@1.0.0-beta.5
  - @italia/avatar@1.0.0-beta.5
  - @italia/back@1.0.0-beta.5
  - @italia/back-to-top@1.0.0-beta.5
  - @italia/breadcrumbs@1.0.0-beta.5
  - @italia/button@1.0.0-beta.5
  - @italia/callout@1.0.0-beta.5
  - @italia/carousel@1.0.0-beta.5
  - @italia/checkbox@1.0.0-beta.5
  - @italia/chip@1.0.0-beta.5
  - @italia/collapse@1.0.0-beta.5
  - @italia/dimmer@1.0.0-beta.5
  - @italia/forward@1.0.0-beta.5
  - @italia/hero@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5
  - @italia/input@1.0.0-beta.5
  - @italia/modal@1.0.0-beta.5
  - @italia/navscroll@1.0.0-beta.5
  - @italia/notification@1.0.0-beta.5
  - @italia/radio@1.0.0-beta.5
  - @italia/rating@1.0.0-beta.5
  - @italia/section@1.0.0-beta.5
  - @italia/select@1.0.0-beta.5
  - @italia/skiplinks@1.0.0-beta.5
  - @italia/sticky@1.0.0-beta.5
  - @italia/timeline@1.0.0-beta.5
  - @italia/toggle@1.0.0-beta.5
  - @italia/thumbnav@1.0.0-beta.5
  - @italia/tooltip@1.0.0-beta.5
  - @italia/transfer@1.0.0-beta.5

### `dimmer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.5
  - @italia/globals@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5

### `dropdown`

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

### `forward`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-beta.5

### `header`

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

### `hero`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5

### `megamenu`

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

### `modal`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.5
  - @italia/globals@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5

### `navscroll`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.5
  - @italia/globals@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5
  - @italia/modal@1.0.0-beta.5

### `notification`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5

### `pagination`

### Patch Changes

- [`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd) Thanks [@astagi](https://github.com/astagi)! - fix: disconnected token/property regressions found by the BSI #1888 audit (refs #524)

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `popover`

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

### `progress`

### Patch Changes

- [`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd) Thanks [@astagi](https://github.com/astagi)! - fix: disconnected token/property regressions found by the BSI #1888 audit (refs #524)

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `radio`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `rating`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5
  - @italia/radio@1.0.0-beta.5

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `stepper`

### Patch Changes

- [`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd) Thanks [@astagi](https://github.com/astagi)! - fix: disconnected token/property regressions found by the BSI #1888 audit (refs #524)

- Updated dependencies []:
  - @italia/button@1.0.0-beta.5
  - @italia/globals@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `tabs`

### Patch Changes

- [`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd) Thanks [@astagi](https://github.com/astagi)! - fix: disconnected token/property regressions found by the BSI #1888 audit (refs #524)

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5

### `thumbnav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `timeline`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `toggle`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/checkbox@1.0.0-beta.5
  - @italia/globals@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5

### `toolbar`

### Patch Changes

- [`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd) Thanks [@astagi](https://github.com/astagi)! - fix: disconnected token/property regressions found by the BSI #1888 audit (refs #524)

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5

### `tooltip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.5
  - @italia/globals@1.0.0-beta.5

### `transfer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5

### `upload`

### Patch Changes

- [`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd) Thanks [@astagi](https://github.com/astagi)! - fix: disconnected token/property regressions found by the BSI #1888 audit (refs #524)

- Updated dependencies [[`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd)]:
  - @italia/progress@1.0.0-beta.5
  - @italia/avatar@1.0.0-beta.5
  - @italia/globals@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5

### `video`

### Patch Changes

- [`20d29c0`](https://github.com/italia/dev-kit-italia/commit/20d29c0fac02c40192bde02125efad723785d1cd) Thanks [@astagi](https://github.com/astagi)! - fix: disconnected token/property regressions found by the BSI #1888 audit (refs #524)

- Updated dependencies []:
  - @italia/button@1.0.0-beta.5
  - @italia/checkbox@1.0.0-beta.5
  - @italia/globals@1.0.0-beta.5
  - @italia/i18n@1.0.0-beta.5
  - @italia/icon@1.0.0-beta.5

## 1.0.0-beta.4

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.4
  - @italia/collapse@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

### `alert`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

### `avatar`

### Minor Changes

- [#540](https://github.com/italia/dev-kit-italia/pull/540) [`be11291`](https://github.com/italia/dev-kit-italia/commit/be1129144c64c851b61f94963f3dba6f499c7947) Thanks [@Fupete](https://github.com/Fupete)! - Sostituiti i valori hardcoded con var(--#{$prefix}avatar-dot-offset-\*, fallback), fallback esplicito perché questo file vive fuori dallo shadow root di it-avatar

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

### `back`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `bottom-nav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4
  - @italia/sticky@1.0.0-beta.4

### `breadcrumbs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `callout`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4

### `card`

### Patch Changes

- [#543](https://github.com/italia/dev-kit-italia/pull/543) [`f43dd5a`](https://github.com/italia/dev-kit-italia/commit/f43dd5a4b7c20a892909312351b3961f5e16cf4b) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed card body rendering even if empty in profile and location variants

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `carousel`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`f43dd5a`](https://github.com/italia/dev-kit-italia/commit/f43dd5a4b7c20a892909312351b3961f5e16cf4b)]:
  - @italia/card@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4

### `checkbox`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4

### `chip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`be11291`](https://github.com/italia/dev-kit-italia/commit/be1129144c64c851b61f94963f3dba6f499c7947)]:
  - @italia/avatar@1.0.0-beta.4
  - @italia/button@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `dev-kit-italia`

### Patch Changes

- [#546](https://github.com/italia/dev-kit-italia/pull/546) [`8f7a790`](https://github.com/italia/dev-kit-italia/commit/8f7a790596f735820f655985fda86bedae73d9b1) Thanks [@Fupete](https://github.com/Fupete)! - Circular focus ring on star buttons (align with BSI #1946)

- Updated dependencies [[`039dd40`](https://github.com/italia/dev-kit-italia/commit/039dd40d29704ea240a39684339f08d791343f17), [`be11291`](https://github.com/italia/dev-kit-italia/commit/be1129144c64c851b61f94963f3dba6f499c7947), [`87eca73`](https://github.com/italia/dev-kit-italia/commit/87eca737952002a470045e1abd302a0708a01dc2), [`8f7a790`](https://github.com/italia/dev-kit-italia/commit/8f7a790596f735820f655985fda86bedae73d9b1), [`c33e8d8`](https://github.com/italia/dev-kit-italia/commit/c33e8d8f9fb2cfc4f094993d228823f2be926952), [`8669f5f`](https://github.com/italia/dev-kit-italia/commit/8669f5f9c08cba6e6e948ad4b432c11c4e10fa32), [`f43dd5a`](https://github.com/italia/dev-kit-italia/commit/f43dd5a4b7c20a892909312351b3961f5e16cf4b)]:
  - @italia/modal@1.0.0-beta.4
  - @italia/avatar@1.0.0-beta.4
  - @italia/tabs@1.0.0-beta.4
  - @italia/rating@1.0.0-beta.4
  - @italia/toolbar@1.0.0-beta.4
  - @italia/upload@1.0.0-beta.4
  - @italia/card@1.0.0-beta.4
  - @italia/chip@1.0.0-beta.4
  - @italia/accordion@1.0.0-beta.4
  - @italia/alert@1.0.0-beta.4
  - @italia/autocomplete@1.0.0-beta.4
  - @italia/back@1.0.0-beta.4
  - @italia/back-to-top@1.0.0-beta.4
  - @italia/bottom-nav@1.0.0-beta.4
  - @italia/breadcrumbs@1.0.0-beta.4
  - @italia/button@1.0.0-beta.4
  - @italia/callout@1.0.0-beta.4
  - @italia/carousel@1.0.0-beta.4
  - @italia/checkbox@1.0.0-beta.4
  - @italia/collapse@1.0.0-beta.4
  - @italia/dimmer@1.0.0-beta.4
  - @italia/dropdown@1.0.0-beta.4
  - @italia/forward@1.0.0-beta.4
  - @italia/header@1.0.0-beta.4
  - @italia/hero@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4
  - @italia/input@1.0.0-beta.4
  - @italia/megamenu@1.0.0-beta.4
  - @italia/navscroll@1.0.0-beta.4
  - @italia/notification@1.0.0-beta.4
  - @italia/pagination@1.0.0-beta.4
  - @italia/popover@1.0.0-beta.4
  - @italia/progress@1.0.0-beta.4
  - @italia/radio@1.0.0-beta.4
  - @italia/section@1.0.0-beta.4
  - @italia/select@1.0.0-beta.4
  - @italia/skiplinks@1.0.0-beta.4
  - @italia/stepper@1.0.0-beta.4
  - @italia/sticky@1.0.0-beta.4
  - @italia/timeline@1.0.0-beta.4
  - @italia/toggle@1.0.0-beta.4
  - @italia/thumbnav@1.0.0-beta.4
  - @italia/tooltip@1.0.0-beta.4
  - @italia/transfer@1.0.0-beta.4
  - @italia/video@1.0.0-beta.4

### `dimmer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

### `dropdown`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4
  - @italia/popover@1.0.0-beta.4

### `forward`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-beta.4

### `header`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`039dd40`](https://github.com/italia/dev-kit-italia/commit/039dd40d29704ea240a39684339f08d791343f17)]:
  - @italia/modal@1.0.0-beta.4
  - @italia/button@1.0.0-beta.4
  - @italia/dropdown@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

### `hero`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

### `megamenu`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.4
  - @italia/dropdown@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

### `modal`

### Patch Changes

- [#542](https://github.com/italia/dev-kit-italia/pull/542) [`039dd40`](https://github.com/italia/dev-kit-italia/commit/039dd40d29704ea240a39684339f08d791343f17) Thanks [@Fupete](https://github.com/Fupete)! - Remove redundant Sass-literal backdrop reimplementation

- Updated dependencies []:
  - @italia/button@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

### `navscroll`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`039dd40`](https://github.com/italia/dev-kit-italia/commit/039dd40d29704ea240a39684339f08d791343f17)]:
  - @italia/modal@1.0.0-beta.4
  - @italia/button@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

### `notification`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4

### `pagination`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `popover`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4

### `progress`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `radio`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `rating`

### Patch Changes

- [#546](https://github.com/italia/dev-kit-italia/pull/546) [`8f7a790`](https://github.com/italia/dev-kit-italia/commit/8f7a790596f735820f655985fda86bedae73d9b1) Thanks [@Fupete](https://github.com/Fupete)! - Circular focus ring on star buttons (align with BSI #1946)

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4
  - @italia/radio@1.0.0-beta.4

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `stepper`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `tabs`

### Minor Changes

- [#548](https://github.com/italia/dev-kit-italia/pull/548) [`87eca73`](https://github.com/italia/dev-kit-italia/commit/87eca737952002a470045e1abd302a0708a01dc2) Thanks [@deodorhunter](https://github.com/deodorhunter)! - it-tabs border bottom extension when not fullwidth

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4

### `thumbnav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `timeline`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `toggle`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/checkbox@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4

### `toolbar`

### Patch Changes

- [#536](https://github.com/italia/dev-kit-italia/pull/536) [`c33e8d8`](https://github.com/italia/dev-kit-italia/commit/c33e8d8f9fb2cfc4f094993d228823f2be926952) Thanks [@Fupete](https://github.com/Fupete)! - fix(toolbar-item): don't clear aria-orientation on the divider

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4

### `tooltip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4

### `transfer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

### `upload`

### Patch Changes

- [#541](https://github.com/italia/dev-kit-italia/pull/541) [`8669f5f`](https://github.com/italia/dev-kit-italia/commit/8669f5f9c08cba6e6e948ad4b432c11c4e10fa32) Thanks [@Fupete](https://github.com/Fupete)! - Correct gallery drop-box background token

- Updated dependencies [[`be11291`](https://github.com/italia/dev-kit-italia/commit/be1129144c64c851b61f94963f3dba6f499c7947)]:
  - @italia/avatar@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4
  - @italia/progress@1.0.0-beta.4

### `video`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.4
  - @italia/checkbox@1.0.0-beta.4
  - @italia/globals@1.0.0-beta.4
  - @italia/i18n@1.0.0-beta.4
  - @italia/icon@1.0.0-beta.4

## 1.0.0-beta.3

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.3
  - @italia/collapse@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3

### `alert`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3

### `avatar`

### Patch Changes

- [#511](https://github.com/italia/dev-kit-italia/pull/511) [`fe1096d`](https://github.com/italia/dev-kit-italia/commit/fe1096da6e0eced4506f28dad21bf1b927016529) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fixed text avatars with `href` being unclickable and not triggering mouse interactions (e.g. a wrapping `it-tooltip` opened only on focus, not on hover): `pointer-events: none` is now limited to non-interactive text avatars

- [#511](https://github.com/italia/dev-kit-italia/pull/511) [`fe1096d`](https://github.com/italia/dev-kit-italia/commit/fe1096da6e0eced4506f28dad21bf1b927016529) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Replaced hardcoded `--bsi-` custom property names with the interpolated `$prefix`, so styles keep working with a custom Bootstrap Italia prefix. Also fixed the avatar presence dot reading `--#{$prefix}avatar-dot-offset-top` instead of `--#{$prefix}avatar-dot-offset-bottom` (default aligned to `8px`, as in Bootstrap Italia)

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3

### `back`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `bottom-nav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3
  - @italia/sticky@1.0.0-beta.3

### `breadcrumbs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `callout`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3

### `card`

### Patch Changes

- [#516](https://github.com/italia/dev-kit-italia/pull/516) [`fdae554`](https://github.com/italia/dev-kit-italia/commit/fdae554af8d39c72123b2d4dc9d47b8d930c2743) Thanks [@Fupete](https://github.com/Fupete)! - Fixed card profile content class

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `carousel`

### Patch Changes

- [#511](https://github.com/italia/dev-kit-italia/pull/511) [`fe1096d`](https://github.com/italia/dev-kit-italia/commit/fe1096da6e0eced4506f28dad21bf1b927016529) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Replaced hardcoded `--bsi-` custom property names with the interpolated `$prefix`, so styles keep working with a custom Bootstrap Italia prefix. Also fixed the avatar presence dot reading `--#{$prefix}avatar-dot-offset-top` instead of `--#{$prefix}avatar-dot-offset-bottom` (default aligned to `8px`, as in Bootstrap Italia)

- Updated dependencies [[`fdae554`](https://github.com/italia/dev-kit-italia/commit/fdae554af8d39c72123b2d4dc9d47b8d930c2743)]:
  - @italia/card@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3

### `checkbox`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3

### `chip`

### Patch Changes

- [#511](https://github.com/italia/dev-kit-italia/pull/511) [`fe1096d`](https://github.com/italia/dev-kit-italia/commit/fe1096da6e0eced4506f28dad21bf1b927016529) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Replaced hardcoded `--bsi-` custom property names with the interpolated `$prefix`, so styles keep working with a custom Bootstrap Italia prefix. Also fixed the avatar presence dot reading `--#{$prefix}avatar-dot-offset-top` instead of `--#{$prefix}avatar-dot-offset-bottom` (default aligned to `8px`, as in Bootstrap Italia)

- Updated dependencies [[`fe1096d`](https://github.com/italia/dev-kit-italia/commit/fe1096da6e0eced4506f28dad21bf1b927016529), [`fe1096d`](https://github.com/italia/dev-kit-italia/commit/fe1096da6e0eced4506f28dad21bf1b927016529)]:
  - @italia/avatar@1.0.0-beta.3
  - @italia/button@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `dev-kit-italia`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`fe1096d`](https://github.com/italia/dev-kit-italia/commit/fe1096da6e0eced4506f28dad21bf1b927016529), [`9294912`](https://github.com/italia/dev-kit-italia/commit/92949120525f2486434b2ca56a9a784e61e1c9d6), [`078b02a`](https://github.com/italia/dev-kit-italia/commit/078b02a34bf2b2f31ffe4ec5ab56abb5a5cf15db), [`eecc42d`](https://github.com/italia/dev-kit-italia/commit/eecc42da2ea24f68fbf39b406e3fab2af1073b97), [`fe1096d`](https://github.com/italia/dev-kit-italia/commit/fe1096da6e0eced4506f28dad21bf1b927016529), [`90a6bbc`](https://github.com/italia/dev-kit-italia/commit/90a6bbc8ff111be3c8c842a3e81040cc5576ea0d), [`bbd57df`](https://github.com/italia/dev-kit-italia/commit/bbd57df519e38f7a1f986fb588fd3c5dff15b5ad), [`bbd57df`](https://github.com/italia/dev-kit-italia/commit/bbd57df519e38f7a1f986fb588fd3c5dff15b5ad), [`fdae554`](https://github.com/italia/dev-kit-italia/commit/fdae554af8d39c72123b2d4dc9d47b8d930c2743)]:
  - @italia/avatar@1.0.0-beta.3
  - @italia/header@1.0.0-beta.3
  - @italia/pagination@1.0.0-beta.3
  - @italia/navscroll@1.0.0-beta.3
  - @italia/carousel@1.0.0-beta.3
  - @italia/chip@1.0.0-beta.3
  - @italia/upload@1.0.0-beta.3
  - @italia/progress@1.0.0-beta.3
  - @italia/stepper@1.0.0-beta.3
  - @italia/card@1.0.0-beta.3
  - @italia/accordion@1.0.0-beta.3
  - @italia/alert@1.0.0-beta.3
  - @italia/autocomplete@1.0.0-beta.3
  - @italia/back@1.0.0-beta.3
  - @italia/back-to-top@1.0.0-beta.3
  - @italia/bottom-nav@1.0.0-beta.3
  - @italia/breadcrumbs@1.0.0-beta.3
  - @italia/button@1.0.0-beta.3
  - @italia/callout@1.0.0-beta.3
  - @italia/checkbox@1.0.0-beta.3
  - @italia/collapse@1.0.0-beta.3
  - @italia/dimmer@1.0.0-beta.3
  - @italia/dropdown@1.0.0-beta.3
  - @italia/forward@1.0.0-beta.3
  - @italia/hero@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3
  - @italia/input@1.0.0-beta.3
  - @italia/megamenu@1.0.0-beta.3
  - @italia/modal@1.0.0-beta.3
  - @italia/notification@1.0.0-beta.3
  - @italia/popover@1.0.0-beta.3
  - @italia/radio@1.0.0-beta.3
  - @italia/rating@1.0.0-beta.3
  - @italia/section@1.0.0-beta.3
  - @italia/select@1.0.0-beta.3
  - @italia/skiplinks@1.0.0-beta.3
  - @italia/sticky@1.0.0-beta.3
  - @italia/tabs@1.0.0-beta.3
  - @italia/timeline@1.0.0-beta.3
  - @italia/toggle@1.0.0-beta.3
  - @italia/thumbnav@1.0.0-beta.3
  - @italia/toolbar@1.0.0-beta.3
  - @italia/tooltip@1.0.0-beta.3
  - @italia/transfer@1.0.0-beta.3
  - @italia/video@1.0.0-beta.3

### `dimmer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3

### `dropdown`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3
  - @italia/popover@1.0.0-beta.3

### `forward`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-beta.3

### `header`

### Patch Changes

- [#519](https://github.com/italia/dev-kit-italia/pull/519) [`9294912`](https://github.com/italia/dev-kit-italia/commit/92949120525f2486434b2ca56a9a784e61e1c9d6) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed navabar link border color on mobile

- [#511](https://github.com/italia/dev-kit-italia/pull/511) [`fe1096d`](https://github.com/italia/dev-kit-italia/commit/fe1096da6e0eced4506f28dad21bf1b927016529) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Replaced hardcoded `--bsi-` custom property names with the interpolated `$prefix`, so styles keep working with a custom Bootstrap Italia prefix. Also fixed the avatar presence dot reading `--#{$prefix}avatar-dot-offset-top` instead of `--#{$prefix}avatar-dot-offset-bottom` (default aligned to `8px`, as in Bootstrap Italia)

- Updated dependencies []:
  - @italia/button@1.0.0-beta.3
  - @italia/dropdown@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3
  - @italia/modal@1.0.0-beta.3

### `hero`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3

### `megamenu`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.3
  - @italia/dropdown@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3

### `modal`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3

### `navscroll`

### Patch Changes

- [#522](https://github.com/italia/dev-kit-italia/pull/522) [`eecc42d`](https://github.com/italia/dev-kit-italia/commit/eecc42da2ea24f68fbf39b406e3fab2af1073b97) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fixed the scrollspy marking the wrong menu entry as active, and the animated scroll overshooting on the first and last section.

  The active section was measured with `offsetTop`, which is relative to the nearest positioned ancestor rather than to the scroll container. Any positioned wrapper in between falsified it — including the one `it-section` produces by default, since bootstrap-italia styles `.section-content` as `position: relative`, zeroing the `offsetTop` of every section and leaving the last menu entry permanently active. Section positions are now measured against the scroll container, the same way `scrollToElement()` already did.

  The animated scroll after a click now sets each frame's position with `behavior: 'instant'`. bootstrap-italia sets `scroll-behavior: smooth` on `:root`, so every frame of the animation used to start its own native smooth scroll: the browser chased a moving target, never reached it, and kept easing long after the animation had finished — the click landed hundreds of pixels short and the page drifted for seconds.

  The scroll events emitted during that animation no longer overwrite the entry the click had just selected, and the animation target is clamped to the scrollable range.

- Updated dependencies []:
  - @italia/button@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3
  - @italia/modal@1.0.0-beta.3

### `notification`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3

### `pagination`

### Patch Changes

- [#517](https://github.com/italia/dev-kit-italia/pull/517) [`078b02a`](https://github.com/italia/dev-kit-italia/commit/078b02a34bf2b2f31ffe4ec5ab56abb5a5cf15db) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed pagination items role to expose a valid list structure in the accessibility tree

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `popover`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3

### `progress`

### Patch Changes

- [#512](https://github.com/italia/dev-kit-italia/pull/512) [`90a6bbc`](https://github.com/italia/dev-kit-italia/commit/90a6bbc8ff111be3c8c842a3e81040cc5576ea0d) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fixed `it-progress[type="donut"]` ignoring the semantic `color` variants (`default`, `success`, `info`, `warning`, `danger`), which all collapsed onto the same color. Each variant now maps to the same design token the matching Progress Bar variant uses, and the resulting color is exposed as the `--it-progress-donut-color` custom property for per-instance customization

- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `radio`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `rating`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3
  - @italia/radio@1.0.0-beta.3

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `stepper`

### Minor Changes

- [#523](https://github.com/italia/dev-kit-italia/pull/523) [`bbd57df`](https://github.com/italia/dev-kit-italia/commit/bbd57df519e38f7a1f986fb588fd3c5dff15b5ad) Thanks [@deodorhunter](https://github.com/deodorhunter)! - **Stepper: allow blocking progress when the step form is invalid**
  - New `next-disabled` attribute on `it-stepper`: disables the "Next" button as well as "Confirm" (which previously lacked a `?disabled` binding and could not be disabled externally). It is combined via OR with automatic disabling at sequence boundaries; the "Back" button is unaffected.
  - `it-stepper-change` is now cancelable when triggered by clicking the "Next" button: calling `preventDefault()` blocks the step change, allowing the consumer to display errors with `reportValidity()` or execute asynchronous checks. When emitted by the public `next()` / `prev()` methods, it remains non-cancelable so consumers cannot lock themselves inside their own listener. It continues to not be emitted when directly setting `current`.
  - `it-stepper-confirm` remains non-cancelable by design: it has no default behavior to block (it does not advance the step), so the consumer already has full control over what happens on confirmation. To prevent confirmation, use `next-disabled`.
  - New exported type: `StepperChangeEventDetail`.
  - Stories, MDX documentation, and the example apps updated with both approaches.

- [#523](https://github.com/italia/dev-kit-italia/pull/523) [`bbd57df`](https://github.com/italia/dev-kit-italia/commit/bbd57df519e38f7a1f986fb588fd3c5dff15b5ad) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Exposed the stepper nav arrows as CSS parts
  - The `it-icon` elements inside the "Indietro" and "Avanti" buttons now forward their `icon` part as `prev-icon` and `next-icon`, so consumers can style them with `it-stepper::part(next-icon)`. They were previously unreachable: `it-icon` exposes its svg as `icon`, but a part only reaches the tree that holds the element — the stepper's shadow root — and no `exportparts` forwarded it out to the page. The only lever left to consumers was the `--bsi-icon-size-s` custom property, which inherits across the shadow boundary but only controls size.
  - The two names are distinct because the header check marks and the per-step icons are `it-icon` elements too: forwarding them all as `icon` would let a single consumer rule hit every one of them.
  - Documented all of the stepper's parts with `@csspart`, which were previously unlisted: `stepper`, `header`, `header-list`, `content`, `nav`, `progress`, `dots`, `save`, `focusable`, plus the two new ones.

### Patch Changes

- Updated dependencies []:
  - @italia/button@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `tabs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3

### `thumbnav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `timeline`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `toggle`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/checkbox@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3

### `toolbar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3

### `tooltip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3

### `transfer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3

### `upload`

### Patch Changes

- [#511](https://github.com/italia/dev-kit-italia/pull/511) [`fe1096d`](https://github.com/italia/dev-kit-italia/commit/fe1096da6e0eced4506f28dad21bf1b927016529) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Replaced hardcoded `--bsi-` custom property names with the interpolated `$prefix`, so styles keep working with a custom Bootstrap Italia prefix. Also fixed the avatar presence dot reading `--#{$prefix}avatar-dot-offset-top` instead of `--#{$prefix}avatar-dot-offset-bottom` (default aligned to `8px`, as in Bootstrap Italia)

- Updated dependencies [[`fe1096d`](https://github.com/italia/dev-kit-italia/commit/fe1096da6e0eced4506f28dad21bf1b927016529), [`fe1096d`](https://github.com/italia/dev-kit-italia/commit/fe1096da6e0eced4506f28dad21bf1b927016529), [`90a6bbc`](https://github.com/italia/dev-kit-italia/commit/90a6bbc8ff111be3c8c842a3e81040cc5576ea0d)]:
  - @italia/avatar@1.0.0-beta.3
  - @italia/progress@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3

### `video`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-beta.3
  - @italia/checkbox@1.0.0-beta.3
  - @italia/globals@1.0.0-beta.3
  - @italia/i18n@1.0.0-beta.3
  - @italia/icon@1.0.0-beta.3

## 1.0.0-beta.2

### `accordion`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/button@1.0.0-beta.2
  - @italia/collapse@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2

### `alert`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `autocomplete`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2

### `avatar`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2

### `back`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `back-to-top`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `bottom-nav`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2
  - @italia/sticky@1.0.0-beta.2

### `breadcrumbs`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `button`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `callout`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/collapse@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2

### `card`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `carousel`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/card@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2

### `checkbox`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2

### `chip`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/avatar@1.0.0-beta.2
  - @italia/button@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2

### `collapse`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `dev-kit-italia`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/accordion@1.0.0-beta.2
  - @italia/alert@1.0.0-beta.2
  - @italia/autocomplete@1.0.0-beta.2
  - @italia/avatar@1.0.0-beta.2
  - @italia/back@1.0.0-beta.2
  - @italia/back-to-top@1.0.0-beta.2
  - @italia/bottom-nav@1.0.0-beta.2
  - @italia/breadcrumbs@1.0.0-beta.2
  - @italia/button@1.0.0-beta.2
  - @italia/callout@1.0.0-beta.2
  - @italia/card@1.0.0-beta.2
  - @italia/carousel@1.0.0-beta.2
  - @italia/checkbox@1.0.0-beta.2
  - @italia/chip@1.0.0-beta.2
  - @italia/collapse@1.0.0-beta.2
  - @italia/dimmer@1.0.0-beta.2
  - @italia/dropdown@1.0.0-beta.2
  - @italia/forward@1.0.0-beta.2
  - @italia/header@1.0.0-beta.2
  - @italia/hero@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2
  - @italia/input@1.0.0-beta.2
  - @italia/megamenu@1.0.0-beta.2
  - @italia/modal@1.0.0-beta.2
  - @italia/navscroll@1.0.0-beta.2
  - @italia/notification@1.0.0-beta.2
  - @italia/pagination@1.0.0-beta.2
  - @italia/popover@1.0.0-beta.2
  - @italia/progress@1.0.0-beta.2
  - @italia/radio@1.0.0-beta.2
  - @italia/rating@1.0.0-beta.2
  - @italia/section@1.0.0-beta.2
  - @italia/select@1.0.0-beta.2
  - @italia/skiplinks@1.0.0-beta.2
  - @italia/stepper@1.0.0-beta.2
  - @italia/sticky@1.0.0-beta.2
  - @italia/tabs@1.0.0-beta.2
  - @italia/thumbnav@1.0.0-beta.2
  - @italia/timeline@1.0.0-beta.2
  - @italia/toggle@1.0.0-beta.2
  - @italia/toolbar@1.0.0-beta.2
  - @italia/tooltip@1.0.0-beta.2
  - @italia/transfer@1.0.0-beta.2
  - @italia/upload@1.0.0-beta.2
  - @italia/video@1.0.0-beta.2

### `dimmer`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/button@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2

### `dropdown`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/button@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2
  - @italia/popover@1.0.0-beta.2

### `forward`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `globals`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/i18n@1.0.0-beta.2

### `header`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/button@1.0.0-beta.2
  - @italia/dropdown@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2
  - @italia/modal@1.0.0-beta.2

### `hero`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `i18n`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

### `icon`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `input`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2

### `megamenu`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/button@1.0.0-beta.2
  - @italia/dropdown@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2

### `modal`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/button@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2

### `navscroll`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/button@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2
  - @italia/modal@1.0.0-beta.2

### `notification`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2

### `pagination`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `popover`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/button@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2

### `progress`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `radio`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `rating`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2
  - @italia/radio@1.0.0-beta.2

### `section`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `select`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2

### `skiplinks`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `stepper`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/button@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2

### `sticky`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `tabs`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2

### `thumbnav`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `timeline`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `toggle`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/checkbox@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2

### `toolbar`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2

### `tooltip`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/button@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2

### `transfer`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/globals@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2

### `upload`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/avatar@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2
  - @italia/progress@1.0.0-beta.2

### `video`

### Patch Changes

- [`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed release packaging

- Updated dependencies [[`87c09ca`](https://github.com/italia/dev-kit-italia/commit/87c09ca0e1d8ffc77344e5bfb30bf6d4a3a7b59d)]:
  - @italia/button@1.0.0-beta.2
  - @italia/checkbox@1.0.0-beta.2
  - @italia/globals@1.0.0-beta.2
  - @italia/i18n@1.0.0-beta.2
  - @italia/icon@1.0.0-beta.2

## 1.0.0-beta.1

### `accordion`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/collapse@1.0.0-beta.1
  - @italia/globals@1.0.0-beta.1
  - @italia/button@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

### `alert`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `autocomplete`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [#485](https://github.com/italia/dev-kit-italia/pull/485) [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64) Thanks [@astagi](https://github.com/astagi)! - Updated to bootstrap-italia 3.0.0-beta.4

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/i18n@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

### `avatar`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd) Thanks [@pnicolli](https://github.com/pnicolli)! - Use $prefix from bsi scss config properly everywhere

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/i18n@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

### `back`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `back-to-top`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `bottom-nav`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [#473](https://github.com/italia/dev-kit-italia/pull/473) [`a8a5e6f`](https://github.com/italia/dev-kit-italia/commit/a8a5e6f3dafa23272bfc57b7df86349053722cee) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fixed active item text color in `it-bottom-nav-item` incorrectly applying to all items instead of only the active one

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/sticky@1.0.0-beta.1

### `breadcrumbs`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `button`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `callout`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd) Thanks [@pnicolli](https://github.com/pnicolli)! - Use $prefix from bsi scss config properly everywhere

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/collapse@1.0.0-beta.1
  - @italia/globals@1.0.0-beta.1

### `card`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `carousel`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [#470](https://github.com/italia/dev-kit-italia/pull/470) [`0fe470c`](https://github.com/italia/dev-kit-italia/commit/0fe470c4d850586874c46efd84e7d0431c4b16fd) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fixed `aria-roledescription` being set on the shadow DOM wrapper, where it had no effect since that element carries `role="presentation"`. It is now set on the host element instead, next to the `region` landmark.

- [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd) Thanks [@pnicolli](https://github.com/pnicolli)! - Use $prefix from bsi scss config properly everywhere

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/card@1.0.0-beta.1
  - @italia/i18n@1.0.0-beta.1

### `checkbox`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [#485](https://github.com/italia/dev-kit-italia/pull/485) [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64) Thanks [@astagi](https://github.com/astagi)! - Updated to bootstrap-italia 3.0.0-beta.4

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/i18n@1.0.0-beta.1

### `chip`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd) Thanks [@pnicolli](https://github.com/pnicolli)! - Use $prefix from bsi scss config properly everywhere

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4), [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/avatar@1.0.0-beta.1
  - @italia/button@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

### `collapse`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `dev-kit-italia`

### Minor Changes

- [#492](https://github.com/italia/dev-kit-italia/pull/492) [`aa3a85e`](https://github.com/italia/dev-kit-italia/commit/aa3a85ec712531758d312897eaa24d024c691b3c) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add Titillium Pro font support

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd) Thanks [@pnicolli](https://github.com/pnicolli)! - Use $prefix from bsi scss config properly everywhere

- [#485](https://github.com/italia/dev-kit-italia/pull/485) [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64) Thanks [@astagi](https://github.com/astagi)! - Updated to bootstrap-italia 3.0.0-beta.4

- Updated dependencies [[`a8a5e6f`](https://github.com/italia/dev-kit-italia/commit/a8a5e6f3dafa23272bfc57b7df86349053722cee), [`0fe470c`](https://github.com/italia/dev-kit-italia/commit/0fe470c4d850586874c46efd84e7d0431c4b16fd), [`2cb1023`](https://github.com/italia/dev-kit-italia/commit/2cb102330500ebe596a93e361cc8342a56fa7a3e), [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4), [`7df75f1`](https://github.com/italia/dev-kit-italia/commit/7df75f1ae0665be7c11043737ca019bef83e696f), [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd), [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64), [`8583808`](https://github.com/italia/dev-kit-italia/commit/8583808a10437ff7dfc44a6ce5886315a7b35fa8)]:
  - @italia/bottom-nav@1.0.0-beta.1
  - @italia/carousel@1.0.0-beta.1
  - @italia/dropdown@1.0.0-beta.1
  - @italia/autocomplete@1.0.0-beta.1
  - @italia/notification@1.0.0-beta.1
  - @italia/back-to-top@1.0.0-beta.1
  - @italia/breadcrumbs@1.0.0-beta.1
  - @italia/pagination@1.0.0-beta.1
  - @italia/accordion@1.0.0-beta.1
  - @italia/navscroll@1.0.0-beta.1
  - @italia/skiplinks@1.0.0-beta.1
  - @italia/checkbox@1.0.0-beta.1
  - @italia/collapse@1.0.0-beta.1
  - @italia/megamenu@1.0.0-beta.1
  - @italia/progress@1.0.0-beta.1
  - @italia/thumbnav@1.0.0-beta.1
  - @italia/timeline@1.0.0-beta.1
  - @italia/transfer@1.0.0-beta.1
  - @italia/callout@1.0.0-beta.1
  - @italia/popover@1.0.0-beta.1
  - @italia/section@1.0.0-beta.1
  - @italia/stepper@1.0.0-beta.1
  - @italia/toolbar@1.0.0-beta.1
  - @italia/tooltip@1.0.0-beta.1
  - @italia/avatar@1.0.0-beta.1
  - @italia/button@1.0.0-beta.1
  - @italia/dimmer@1.0.0-beta.1
  - @italia/header@1.0.0-beta.1
  - @italia/rating@1.0.0-beta.1
  - @italia/select@1.0.0-beta.1
  - @italia/sticky@1.0.0-beta.1
  - @italia/toggle@1.0.0-beta.1
  - @italia/upload@1.0.0-beta.1
  - @italia/input@1.0.0-beta.1
  - @italia/modal@1.0.0-beta.1
  - @italia/radio@1.0.0-beta.1
  - @italia/video@1.0.0-beta.1
  - @italia/card@1.0.0-beta.1
  - @italia/chip@1.0.0-beta.1
  - @italia/hero@1.0.0-beta.1
  - @italia/i18n@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1
  - @italia/tabs@1.0.0-beta.1
  - @italia/alert@1.0.0-beta.1
  - @italia/back@1.0.0-beta.1
  - @italia/forward@1.0.0-beta.1

### `dimmer`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/button@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

### `dropdown`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [`2cb1023`](https://github.com/italia/dev-kit-italia/commit/2cb102330500ebe596a93e361cc8342a56fa7a3e) Thanks [@pnicolli](https://github.com/pnicolli)! - Added missing opening animation

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4), [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd), [`8583808`](https://github.com/italia/dev-kit-italia/commit/8583808a10437ff7dfc44a6ce5886315a7b35fa8)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/popover@1.0.0-beta.1
  - @italia/button@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

### `forward`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `globals`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/i18n@1.0.0-beta.1

### `header`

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

### `hero`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd) Thanks [@pnicolli](https://github.com/pnicolli)! - Use $prefix from bsi scss config properly everywhere

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `i18n`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### `icon`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `input`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [#485](https://github.com/italia/dev-kit-italia/pull/485) [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64) Thanks [@astagi](https://github.com/astagi)! - Updated to bootstrap-italia 3.0.0-beta.4

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/i18n@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

### `megamenu`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`2cb1023`](https://github.com/italia/dev-kit-italia/commit/2cb102330500ebe596a93e361cc8342a56fa7a3e), [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/dropdown@1.0.0-beta.1
  - @italia/globals@1.0.0-beta.1
  - @italia/button@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

### `modal`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [#495](https://github.com/italia/dev-kit-italia/pull/495) [`7df75f1`](https://github.com/italia/dev-kit-italia/commit/7df75f1ae0665be7c11043737ca019bef83e696f) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fix dialog role announcement in `it-modal` with NVDA
  - The initial focus now enters on `.modal-content` instead of the `[role="dialog"]` element. NVDA doesn't announce the role when focus lands on the dialog element itself ([nvaccess/nvda#8620](https://github.com/nvaccess/nvda/issues/8620)): users were told the name of the modal but not that it was a dialog, while VoiceOver, JAWS and Narrator announced it correctly. Entering on a descendant has the dialog announced as its ancestor, role included. `.modal-content` is a container and not a control, so its content is still read out after the announcement, as it was before.
  - This also covers the mobile menus of `it-header` and `it-navscroll`, which are `it-modal` instances.
  - Removed `role="document"` from `.modal-dialog`. It was the ARIA 1.0 pattern for letting screen readers switch back to browse mode inside a dialog, superseded by `aria-modal="true"`, and NVDA announced it as "document" right after the dialog role on entering the modal.
  - Removed `#safari-focus-anchor`: it had been left unused since the VoiceOver iOS workarounds moved to the timers in `FocusTrapController`.

- [#507](https://github.com/italia/dev-kit-italia/pull/507) [`8583808`](https://github.com/italia/dev-kit-italia/commit/8583808a10437ff7dfc44a6ce5886315a7b35fa8) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fix header on mobile. Make optional to focus on close button on modal open.

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/button@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

### `navscroll`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [#485](https://github.com/italia/dev-kit-italia/pull/485) [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64) Thanks [@astagi](https://github.com/astagi)! - Updated to bootstrap-italia 3.0.0-beta.4

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4), [`7df75f1`](https://github.com/italia/dev-kit-italia/commit/7df75f1ae0665be7c11043737ca019bef83e696f), [`8583808`](https://github.com/italia/dev-kit-italia/commit/8583808a10437ff7dfc44a6ce5886315a7b35fa8)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/button@1.0.0-beta.1
  - @italia/modal@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

### `notification`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/i18n@1.0.0-beta.1

### `pagination`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `popover`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd) Thanks [@pnicolli](https://github.com/pnicolli)! - Use $prefix from bsi scss config properly everywhere

- [#507](https://github.com/italia/dev-kit-italia/pull/507) [`8583808`](https://github.com/italia/dev-kit-italia/commit/8583808a10437ff7dfc44a6ce5886315a7b35fa8) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fix header on mobile. Make optional to focus on close button on modal open.

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/button@1.0.0-beta.1

### `progress`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `radio`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [#485](https://github.com/italia/dev-kit-italia/pull/485) [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64) Thanks [@astagi](https://github.com/astagi)! - Updated to bootstrap-italia 3.0.0-beta.4

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `rating`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [#485](https://github.com/italia/dev-kit-italia/pull/485) [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64) Thanks [@astagi](https://github.com/astagi)! - Updated to bootstrap-italia 3.0.0-beta.4

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4), [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/radio@1.0.0-beta.1
  - @italia/i18n@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

### `section`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `select`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [#485](https://github.com/italia/dev-kit-italia/pull/485) [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64) Thanks [@astagi](https://github.com/astagi)! - Updated to bootstrap-italia 3.0.0-beta.4

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/i18n@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

### `skiplinks`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `stepper`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd) Thanks [@pnicolli](https://github.com/pnicolli)! - Use $prefix from bsi scss config properly everywhere

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/button@1.0.0-beta.1
  - @italia/i18n@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

### `sticky`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `tabs`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd) Thanks [@pnicolli](https://github.com/pnicolli)! - Use $prefix from bsi scss config properly everywhere

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/i18n@1.0.0-beta.1

### `thumbnav`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `timeline`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `toggle`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [#485](https://github.com/italia/dev-kit-italia/pull/485) [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64) Thanks [@astagi](https://github.com/astagi)! - Updated to bootstrap-italia 3.0.0-beta.4

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4), [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64)]:
  - @italia/checkbox@1.0.0-beta.1
  - @italia/globals@1.0.0-beta.1
  - @italia/i18n@1.0.0-beta.1

### `toolbar`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1

### `tooltip`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/button@1.0.0-beta.1

### `transfer`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [#485](https://github.com/italia/dev-kit-italia/pull/485) [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64) Thanks [@astagi](https://github.com/astagi)! - Updated to bootstrap-italia 3.0.0-beta.4

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4)]:
  - @italia/globals@1.0.0-beta.1
  - @italia/i18n@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

### `upload`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd) Thanks [@pnicolli](https://github.com/pnicolli)! - Use $prefix from bsi scss config properly everywhere

- [#485](https://github.com/italia/dev-kit-italia/pull/485) [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64) Thanks [@astagi](https://github.com/astagi)! - Updated to bootstrap-italia 3.0.0-beta.4

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4), [`aa6a485`](https://github.com/italia/dev-kit-italia/commit/aa6a485dbcad232a000c6c8d852d6fca539cf3dd)]:
  - @italia/progress@1.0.0-beta.1
  - @italia/globals@1.0.0-beta.1
  - @italia/avatar@1.0.0-beta.1
  - @italia/i18n@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

### `video`

### Minor Changes

- [#458](https://github.com/italia/dev-kit-italia/pull/458) [`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4) Thanks [@pnicolli](https://github.com/pnicolli)! - Unified the README file of all components packages, made special packages more consistent (i18n, globals, dev-kit-italia)

### Patch Changes

- Updated dependencies [[`1fd9fda`](https://github.com/italia/dev-kit-italia/commit/1fd9fdab8e3f2e9c7ba799e233306e66832835d4), [`25deaa0`](https://github.com/italia/dev-kit-italia/commit/25deaa012849ae26ba05f2ebb87532e64b1a5c64)]:
  - @italia/checkbox@1.0.0-beta.1
  - @italia/globals@1.0.0-beta.1
  - @italia/button@1.0.0-beta.1
  - @italia/i18n@1.0.0-beta.1
  - @italia/icon@1.0.0-beta.1

## 1.0.0-beta.0

### `accordion`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/button@1.0.0-beta.0
  - @italia/collapse@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0

### `alert`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `autocomplete`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0
  - @italia/i18n@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0

### `avatar`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0
  - @italia/i18n@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0

### `back`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `back-to-top`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `bottom-nav`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0
  - @italia/sticky@1.0.0-beta.0

### `breadcrumbs`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `button`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `callout`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/collapse@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0

### `card`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `carousel`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/card@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0
  - @italia/i18n@1.0.0-beta.0

### `checkbox`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0
  - @italia/i18n@1.0.0-beta.0

### `chip`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/avatar@1.0.0-beta.0
  - @italia/button@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0

### `collapse`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `dev-kit-italia`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/accordion@1.0.0-beta.0
  - @italia/alert@1.0.0-beta.0
  - @italia/autocomplete@1.0.0-beta.0
  - @italia/avatar@1.0.0-beta.0
  - @italia/back@1.0.0-beta.0
  - @italia/back-to-top@1.0.0-beta.0
  - @italia/bottom-nav@1.0.0-beta.0
  - @italia/breadcrumbs@1.0.0-beta.0
  - @italia/button@1.0.0-beta.0
  - @italia/callout@1.0.0-beta.0
  - @italia/card@1.0.0-beta.0
  - @italia/carousel@1.0.0-beta.0
  - @italia/checkbox@1.0.0-beta.0
  - @italia/chip@1.0.0-beta.0
  - @italia/collapse@1.0.0-beta.0
  - @italia/dimmer@1.0.0-beta.0
  - @italia/dropdown@1.0.0-beta.0
  - @italia/forward@1.0.0-beta.0
  - @italia/header@1.0.0-beta.0
  - @italia/hero@1.0.0-beta.0
  - @italia/i18n@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0
  - @italia/input@1.0.0-beta.0
  - @italia/megamenu@1.0.0-beta.0
  - @italia/modal@1.0.0-beta.0
  - @italia/navscroll@1.0.0-beta.0
  - @italia/notification@1.0.0-beta.0
  - @italia/pagination@1.0.0-beta.0
  - @italia/popover@1.0.0-beta.0
  - @italia/progress@1.0.0-beta.0
  - @italia/radio@1.0.0-beta.0
  - @italia/rating@1.0.0-beta.0
  - @italia/section@1.0.0-beta.0
  - @italia/select@1.0.0-beta.0
  - @italia/skiplinks@1.0.0-beta.0
  - @italia/stepper@1.0.0-beta.0
  - @italia/sticky@1.0.0-beta.0
  - @italia/tabs@1.0.0-beta.0
  - @italia/thumbnav@1.0.0-beta.0
  - @italia/timeline@1.0.0-beta.0
  - @italia/toggle@1.0.0-beta.0
  - @italia/toolbar@1.0.0-beta.0
  - @italia/tooltip@1.0.0-beta.0
  - @italia/transfer@1.0.0-beta.0
  - @italia/upload@1.0.0-beta.0
  - @italia/video@1.0.0-beta.0

### `dimmer`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/button@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0

### `dropdown`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/button@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0
  - @italia/popover@1.0.0-beta.0

### `forward`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `globals`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/i18n@1.0.0-beta.0

### `header`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/button@1.0.0-beta.0
  - @italia/dropdown@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0
  - @italia/modal@1.0.0-beta.0

### `hero`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `i18n`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### `icon`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `input`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0
  - @italia/i18n@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0

### `megamenu`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/button@1.0.0-beta.0
  - @italia/dropdown@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0

### `modal`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/button@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0

### `navscroll`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/button@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0
  - @italia/modal@1.0.0-beta.0

### `notification`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0
  - @italia/i18n@1.0.0-beta.0

### `pagination`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `popover`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/button@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0

### `progress`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `radio`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `rating`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0
  - @italia/i18n@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0
  - @italia/radio@1.0.0-beta.0

### `section`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `select`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0
  - @italia/i18n@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0

### `skiplinks`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `stepper`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/button@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0
  - @italia/i18n@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0

### `sticky`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `tabs`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0
  - @italia/i18n@1.0.0-beta.0

### `thumbnav`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `timeline`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `toggle`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/checkbox@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0
  - @italia/i18n@1.0.0-beta.0

### `toolbar`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0

### `tooltip`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/button@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0

### `transfer`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/globals@1.0.0-beta.0
  - @italia/i18n@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0

### `upload`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/avatar@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0
  - @italia/i18n@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0
  - @italia/progress@1.0.0-beta.0

### `video`

### Major Changes

- [#465](https://github.com/italia/dev-kit-italia/pull/465) [`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024) Thanks [@astagi](https://github.com/astagi)! - Beta release

### Patch Changes

- Updated dependencies [[`3cfe4eb`](https://github.com/italia/dev-kit-italia/commit/3cfe4ebcbb253b7b81f17d99a864d7a3bfe8b024)]:
  - @italia/button@1.0.0-beta.0
  - @italia/checkbox@1.0.0-beta.0
  - @italia/globals@1.0.0-beta.0
  - @italia/i18n@1.0.0-beta.0
  - @italia/icon@1.0.0-beta.0

## 1.0.0-alpha.9

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/button@1.0.0-alpha.9
  - @italia/collapse@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9

### `avatar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9

### `bottom-nav`

### Minor Changes

- [#329](https://github.com/italia/dev-kit-italia/pull/329) [`0aa17c5`](https://github.com/italia/dev-kit-italia/commit/0aa17c545f8b0ba9d8e4b3550c0161c73f866148) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add bottom-nav component

### Patch Changes

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/sticky@1.0.0-alpha.9

### `breadcrumbs`

### Minor Changes

- [#329](https://github.com/italia/dev-kit-italia/pull/329) [`0aa17c5`](https://github.com/italia/dev-kit-italia/commit/0aa17c545f8b0ba9d8e4b3550c0161c73f866148) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add bottom-nav component

### Patch Changes

- [`d12b0cb`](https://github.com/italia/dev-kit-italia/commit/d12b0cbcd0862320e601c24fd85d82ff7f7e657d) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed docs link to others components

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9

### `button`

### Minor Changes

- [#293](https://github.com/italia/dev-kit-italia/pull/293) [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Handle Safari bugs and quirks in it-modal and focus-trap-controller

- [#352](https://github.com/italia/dev-kit-italia/pull/352) [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add upload component

### Patch Changes

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9

### `callout`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/collapse@1.0.0-alpha.9

### `card`

### Minor Changes

- [#358](https://github.com/italia/dev-kit-italia/pull/358) [`95cb4d6`](https://github.com/italia/dev-kit-italia/commit/95cb4d62fa58c497960fdf602345dc91afe99e99) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Typography variables changes introduced in bsi recent alphas

### Patch Changes

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9

### `carousel`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`95cb4d6`](https://github.com/italia/dev-kit-italia/commit/95cb4d62fa58c497960fdf602345dc91afe99e99), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/card@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9

### `checkbox`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9

### `chip`

### Minor Changes

- [#358](https://github.com/italia/dev-kit-italia/pull/358) [`95cb4d6`](https://github.com/italia/dev-kit-italia/commit/95cb4d62fa58c497960fdf602345dc91afe99e99) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Typography variables changes introduced in bsi recent alphas

- [#352](https://github.com/italia/dev-kit-italia/pull/352) [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add upload component

### Patch Changes

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/button@1.0.0-alpha.9
  - @italia/avatar@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9

### `dev-kit-italia`

### Minor Changes

- [#317](https://github.com/italia/dev-kit-italia/pull/317) [`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added tabs component

- [`1201f1e`](https://github.com/italia/dev-kit-italia/commit/1201f1e4399f21beb25042a40917d6ad20e8b1dc) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added timeline component

- [#329](https://github.com/italia/dev-kit-italia/pull/329) [`0aa17c5`](https://github.com/italia/dev-kit-italia/commit/0aa17c545f8b0ba9d8e4b3550c0161c73f866148) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add bottom-nav component

- [#359](https://github.com/italia/dev-kit-italia/pull/359) [`d144c97`](https://github.com/italia/dev-kit-italia/commit/d144c972493b2b9d6af7fb3898b3520e7c6fb034) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add transfer component

- [#328](https://github.com/italia/dev-kit-italia/pull/328) [`cfe1a3c`](https://github.com/italia/dev-kit-italia/commit/cfe1a3c5c85fae70323b4f3da7fb5764beac78f9) Thanks [@pnicolli](https://github.com/pnicolli)! - Added it-notification component

- [#321](https://github.com/italia/dev-kit-italia/pull/321) [`b7e062a`](https://github.com/italia/dev-kit-italia/commit/b7e062ab6e6fd79121918e388caf852b53c0ddad) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added dimmer component

- [#353](https://github.com/italia/dev-kit-italia/pull/353) [`21924f1`](https://github.com/italia/dev-kit-italia/commit/21924f1698d0e521e4c5e5d4e05ec2fd197f18b1) Thanks [@pnicolli](https://github.com/pnicolli)! - Added `it-tooltip` component

- [#352](https://github.com/italia/dev-kit-italia/pull/352) [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add upload component

### Patch Changes

- [#354](https://github.com/italia/dev-kit-italia/pull/354) [`7032706`](https://github.com/italia/dev-kit-italia/commit/70327060fecef3bdc649e4f890ca81217e94d9aa) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added it-thumbnav component

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`4c41b98`](https://github.com/italia/dev-kit-italia/commit/4c41b982c1f726769e4c3636c46d66d68eceb174), [`d12b0cb`](https://github.com/italia/dev-kit-italia/commit/d12b0cbcd0862320e601c24fd85d82ff7f7e657d), [`1201f1e`](https://github.com/italia/dev-kit-italia/commit/1201f1e4399f21beb25042a40917d6ad20e8b1dc), [`4c41b98`](https://github.com/italia/dev-kit-italia/commit/4c41b982c1f726769e4c3636c46d66d68eceb174), [`0aa17c5`](https://github.com/italia/dev-kit-italia/commit/0aa17c545f8b0ba9d8e4b3550c0161c73f866148), [`d144c97`](https://github.com/italia/dev-kit-italia/commit/d144c972493b2b9d6af7fb3898b3520e7c6fb034), [`cfe1a3c`](https://github.com/italia/dev-kit-italia/commit/cfe1a3c5c85fae70323b4f3da7fb5764beac78f9), [`21924f1`](https://github.com/italia/dev-kit-italia/commit/21924f1698d0e521e4c5e5d4e05ec2fd197f18b1), [`95cb4d6`](https://github.com/italia/dev-kit-italia/commit/95cb4d62fa58c497960fdf602345dc91afe99e99), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/tabs@1.0.0-alpha.9
  - @italia/button@1.0.0-alpha.9
  - @italia/modal@1.0.0-alpha.9
  - @italia/dropdown@1.0.0-alpha.9
  - @italia/breadcrumbs@1.0.0-alpha.9
  - @italia/timeline@1.0.0-alpha.9
  - @italia/megamenu@1.0.0-alpha.9
  - @italia/bottom-nav@1.0.0-alpha.9
  - @italia/transfer@1.0.0-alpha.9
  - @italia/notification@1.0.0-alpha.9
  - @italia/tooltip@1.0.0-alpha.9
  - @italia/rating@1.0.0-alpha.9
  - @italia/card@1.0.0-alpha.9
  - @italia/chip@1.0.0-alpha.9
  - @italia/navscroll@1.0.0-alpha.9
  - @italia/progress@1.0.0-alpha.9
  - @italia/upload@1.0.0-alpha.9
  - @italia/dimmer@1.0.0-alpha.9
  - @italia/popover@1.0.0-alpha.9
  - @italia/video@1.0.0-alpha.9
  - @italia/accordion@1.0.0-alpha.9
  - @italia/autocomplete@1.0.0-alpha.9
  - @italia/avatar@1.0.0-alpha.9
  - @italia/back-to-top@1.0.0-alpha.9
  - @italia/callout@1.0.0-alpha.9
  - @italia/carousel@1.0.0-alpha.9
  - @italia/checkbox@1.0.0-alpha.9
  - @italia/collapse@1.0.0-alpha.9
  - @italia/hero@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9
  - @italia/input@1.0.0-alpha.9
  - @italia/pagination@1.0.0-alpha.9
  - @italia/radio@1.0.0-alpha.9
  - @italia/section@1.0.0-alpha.9
  - @italia/select@1.0.0-alpha.9
  - @italia/skiplinks@1.0.0-alpha.9
  - @italia/sticky@1.0.0-alpha.9
  - @italia/toggle@1.0.0-alpha.9
  - @italia/thumbnav@1.0.0-alpha.9

### `dimmer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/button@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9

### `dropdown`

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

### `globals`

### Minor Changes

- [#317](https://github.com/italia/dev-kit-italia/pull/317) [`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added tabs component

- [#293](https://github.com/italia/dev-kit-italia/pull/293) [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Handle Safari bugs and quirks in it-modal and focus-trap-controller

- [#352](https://github.com/italia/dev-kit-italia/pull/352) [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add upload component

### Patch Changes

- Updated dependencies []:
  - @italia/i18n@1.0.0-alpha.9

### `hero`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9

### `megamenu`

### Minor Changes

- [#358](https://github.com/italia/dev-kit-italia/pull/358) [`95cb4d6`](https://github.com/italia/dev-kit-italia/commit/95cb4d62fa58c497960fdf602345dc91afe99e99) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Typography variables changes introduced in bsi recent alphas

### Patch Changes

- [`4c41b98`](https://github.com/italia/dev-kit-italia/commit/4c41b982c1f726769e4c3636c46d66d68eceb174) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed bhv for mac/voiceover/firefox on description text. Fixed role

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`4c41b98`](https://github.com/italia/dev-kit-italia/commit/4c41b982c1f726769e4c3636c46d66d68eceb174), [`95cb4d6`](https://github.com/italia/dev-kit-italia/commit/95cb4d62fa58c497960fdf602345dc91afe99e99), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/button@1.0.0-alpha.9
  - @italia/dropdown@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9

### `modal`

### Minor Changes

- [#293](https://github.com/italia/dev-kit-italia/pull/293) [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Handle Safari bugs and quirks in it-modal and focus-trap-controller

- [#352](https://github.com/italia/dev-kit-italia/pull/352) [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add upload component

### Patch Changes

- [`d12b0cb`](https://github.com/italia/dev-kit-italia/commit/d12b0cbcd0862320e601c24fd85d82ff7f7e657d) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed docs link to others components

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/button@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9

### `navscroll`

### Minor Changes

- [#352](https://github.com/italia/dev-kit-italia/pull/352) [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add upload component

### Patch Changes

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`d12b0cb`](https://github.com/italia/dev-kit-italia/commit/d12b0cbcd0862320e601c24fd85d82ff7f7e657d), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/button@1.0.0-alpha.9
  - @italia/modal@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9

### `notification`

### Minor Changes

- [#328](https://github.com/italia/dev-kit-italia/pull/328) [`cfe1a3c`](https://github.com/italia/dev-kit-italia/commit/cfe1a3c5c85fae70323b4f3da7fb5764beac78f9) Thanks [@pnicolli](https://github.com/pnicolli)! - Added it-notification component

### Patch Changes

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9

### `pagination`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9

### `popover`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/button@1.0.0-alpha.9

### `progress`

### Minor Changes

- [#352](https://github.com/italia/dev-kit-italia/pull/352) [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add upload component

### Patch Changes

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9

### `radio`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9

### `rating`

### Minor Changes

- [#358](https://github.com/italia/dev-kit-italia/pull/358) [`95cb4d6`](https://github.com/italia/dev-kit-italia/commit/95cb4d62fa58c497960fdf602345dc91afe99e99) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Typography variables changes introduced in bsi recent alphas

### Patch Changes

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9
  - @italia/radio@1.0.0-alpha.9

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9

### `tabs`

### Minor Changes

- [#317](https://github.com/italia/dev-kit-italia/pull/317) [`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added tabs component

### Patch Changes

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9

### `thumbnav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9

### `timeline`

### Minor Changes

- [`1201f1e`](https://github.com/italia/dev-kit-italia/commit/1201f1e4399f21beb25042a40917d6ad20e8b1dc) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added timeline component

- [#358](https://github.com/italia/dev-kit-italia/pull/358) [`95cb4d6`](https://github.com/italia/dev-kit-italia/commit/95cb4d62fa58c497960fdf602345dc91afe99e99) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Typography variables changes introduced in bsi recent alphas

### Patch Changes

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9

### `toggle`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/checkbox@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9

### `tooltip`

### Minor Changes

- [#353](https://github.com/italia/dev-kit-italia/pull/353) [`21924f1`](https://github.com/italia/dev-kit-italia/commit/21924f1698d0e521e4c5e5d4e05ec2fd197f18b1) Thanks [@pnicolli](https://github.com/pnicolli)! - Added `it-tooltip` component

### Patch Changes

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/button@1.0.0-alpha.9

### `transfer`

### Minor Changes

- [#359](https://github.com/italia/dev-kit-italia/pull/359) [`d144c97`](https://github.com/italia/dev-kit-italia/commit/d144c972493b2b9d6af7fb3898b3520e7c6fb034) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add transfer component

### Patch Changes

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9

### `upload`

### Minor Changes

- [#352](https://github.com/italia/dev-kit-italia/pull/352) [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add upload component

### Patch Changes

- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/progress@1.0.0-alpha.9
  - @italia/avatar@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9

### `video`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b00d9b2`](https://github.com/italia/dev-kit-italia/commit/b00d9b262bec00d3a036e6a38ec8a0e4975d0474), [`fef3f8b`](https://github.com/italia/dev-kit-italia/commit/fef3f8bdde69cebe93c4b5d3b0fd75701f588188), [`a5ee60f`](https://github.com/italia/dev-kit-italia/commit/a5ee60f85c77c681a5c61a87970388318e794188)]:
  - @italia/globals@1.0.0-alpha.9
  - @italia/button@1.0.0-alpha.9
  - @italia/checkbox@1.0.0-alpha.9
  - @italia/i18n@1.0.0-alpha.9
  - @italia/icon@1.0.0-alpha.9

## 1.0.0-alpha.8

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.8
  - @italia/collapse@1.0.0-alpha.8
  - @italia/globals@1.0.0-alpha.8
  - @italia/icon@1.0.0-alpha.8

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8
  - @italia/i18n@1.0.0-alpha.8
  - @italia/icon@1.0.0-alpha.8

### `avatar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8
  - @italia/i18n@1.0.0-alpha.8
  - @italia/icon@1.0.0-alpha.8

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8

### `breadcrumbs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8

### `callout`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-alpha.8
  - @italia/globals@1.0.0-alpha.8

### `card`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8

### `carousel`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/card@1.0.0-alpha.8
  - @italia/globals@1.0.0-alpha.8
  - @italia/i18n@1.0.0-alpha.8

### `checkbox`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8
  - @italia/i18n@1.0.0-alpha.8

### `chip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-alpha.8
  - @italia/button@1.0.0-alpha.8
  - @italia/globals@1.0.0-alpha.8
  - @italia/icon@1.0.0-alpha.8

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8

### `dev-kit-italia`

### Patch Changes

- [`c0234ba`](https://github.com/italia/dev-kit-italia/commit/c0234ba6192c5bfae44826b1b4161deb225e4aea) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed dist export for full.css

- Updated dependencies []:
  - @italia/accordion@1.0.0-alpha.8
  - @italia/autocomplete@1.0.0-alpha.8
  - @italia/avatar@1.0.0-alpha.8
  - @italia/back-to-top@1.0.0-alpha.8
  - @italia/breadcrumbs@1.0.0-alpha.8
  - @italia/button@1.0.0-alpha.8
  - @italia/callout@1.0.0-alpha.8
  - @italia/card@1.0.0-alpha.8
  - @italia/carousel@1.0.0-alpha.8
  - @italia/checkbox@1.0.0-alpha.8
  - @italia/chip@1.0.0-alpha.8
  - @italia/collapse@1.0.0-alpha.8
  - @italia/dropdown@1.0.0-alpha.8
  - @italia/hero@1.0.0-alpha.8
  - @italia/i18n@1.0.0-alpha.8
  - @italia/icon@1.0.0-alpha.8
  - @italia/input@1.0.0-alpha.8
  - @italia/megamenu@1.0.0-alpha.8
  - @italia/modal@1.0.0-alpha.8
  - @italia/navscroll@1.0.0-alpha.8
  - @italia/pagination@1.0.0-alpha.8
  - @italia/popover@1.0.0-alpha.8
  - @italia/progress@1.0.0-alpha.8
  - @italia/radio@1.0.0-alpha.8
  - @italia/rating@1.0.0-alpha.8
  - @italia/section@1.0.0-alpha.8
  - @italia/select@1.0.0-alpha.8
  - @italia/skiplinks@1.0.0-alpha.8
  - @italia/sticky@1.0.0-alpha.8
  - @italia/toggle@1.0.0-alpha.8
  - @italia/video@1.0.0-alpha.8

### `dropdown`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.8
  - @italia/globals@1.0.0-alpha.8
  - @italia/icon@1.0.0-alpha.8
  - @italia/popover@1.0.0-alpha.8

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-alpha.8

### `hero`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8
  - @italia/i18n@1.0.0-alpha.8
  - @italia/icon@1.0.0-alpha.8

### `megamenu`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.8
  - @italia/dropdown@1.0.0-alpha.8
  - @italia/globals@1.0.0-alpha.8
  - @italia/icon@1.0.0-alpha.8

### `modal`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.8
  - @italia/globals@1.0.0-alpha.8
  - @italia/icon@1.0.0-alpha.8

### `navscroll`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.8
  - @italia/globals@1.0.0-alpha.8
  - @italia/icon@1.0.0-alpha.8
  - @italia/modal@1.0.0-alpha.8

### `pagination`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8

### `popover`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.8
  - @italia/globals@1.0.0-alpha.8

### `progress`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8

### `radio`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8

### `rating`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8
  - @italia/i18n@1.0.0-alpha.8
  - @italia/icon@1.0.0-alpha.8
  - @italia/radio@1.0.0-alpha.8

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8
  - @italia/i18n@1.0.0-alpha.8
  - @italia/icon@1.0.0-alpha.8

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.8

### `toggle`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/checkbox@1.0.0-alpha.8
  - @italia/globals@1.0.0-alpha.8
  - @italia/i18n@1.0.0-alpha.8

### `video`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.8
  - @italia/checkbox@1.0.0-alpha.8
  - @italia/globals@1.0.0-alpha.8
  - @italia/i18n@1.0.0-alpha.8
  - @italia/icon@1.0.0-alpha.8

## 1.0.0-alpha.7

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40), [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c)]:
  - @italia/button@1.0.0-alpha.7
  - @italia/globals@1.0.0-alpha.7
  - @italia/collapse@1.0.0-alpha.7
  - @italia/icon@1.0.0-alpha.7

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7
  - @italia/i18n@1.0.0-alpha.7
  - @italia/icon@1.0.0-alpha.7

### `avatar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7
  - @italia/i18n@1.0.0-alpha.7
  - @italia/icon@1.0.0-alpha.7

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7

### `breadcrumbs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7

### `button`

### Patch Changes

- [#320](https://github.com/italia/dev-kit-italia/pull/320) [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-progress component

- [#320](https://github.com/italia/dev-kit-italia/pull/320) [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Removed attribute "icon" from it-button because self-managed

- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7

### `callout`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7
  - @italia/collapse@1.0.0-alpha.7

### `card`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7

### `carousel`

### Minor Changes

- [#307](https://github.com/italia/dev-kit-italia/pull/307) [`37e516b`](https://github.com/italia/dev-kit-italia/commit/37e516ba5750b2d4dd7d13bebdafd4fe778f022d) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added Carousel component

### Patch Changes

- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7
  - @italia/card@1.0.0-alpha.7
  - @italia/i18n@1.0.0-alpha.7

### `checkbox`

### Patch Changes

- [#316](https://github.com/italia/dev-kit-italia/pull/316) [`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-toggle component as an extension of it-checkbox

- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7
  - @italia/i18n@1.0.0-alpha.7

### `chip`

### Patch Changes

- [#320](https://github.com/italia/dev-kit-italia/pull/320) [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-progress component

- [#320](https://github.com/italia/dev-kit-italia/pull/320) [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Removed attribute "icon" from it-button because self-managed

- Updated dependencies [[`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40), [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c)]:
  - @italia/button@1.0.0-alpha.7
  - @italia/globals@1.0.0-alpha.7
  - @italia/avatar@1.0.0-alpha.7
  - @italia/icon@1.0.0-alpha.7

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7

### `dev-kit-italia`

### Minor Changes

- [#307](https://github.com/italia/dev-kit-italia/pull/307) [`37e516b`](https://github.com/italia/dev-kit-italia/commit/37e516ba5750b2d4dd7d13bebdafd4fe778f022d) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added Carousel component

- [#276](https://github.com/italia/dev-kit-italia/pull/276) [`56a02b8`](https://github.com/italia/dev-kit-italia/commit/56a02b8072dbf1259cff380cf78bdd69ac5a813c) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add dev-kit tracking documentation

- [#330](https://github.com/italia/dev-kit-italia/pull/330) [`5cf5bb0`](https://github.com/italia/dev-kit-italia/commit/5cf5bb0a3a62ef46c808f92250a4c016f9abddad) Thanks [@pnicolli](https://github.com/pnicolli)! - Added styles file `full.css` which contains all bootstrap-italia styles. It is meant to help with the migration process from bootstrap-italia to dev-kit-italia.

### Patch Changes

- [#320](https://github.com/italia/dev-kit-italia/pull/320) [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-progress component

- [#316](https://github.com/italia/dev-kit-italia/pull/316) [`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-toggle component as an extension of it-checkbox

- [`22eb901`](https://github.com/italia/dev-kit-italia/commit/22eb901eae2c2a4cae23b981f39ec838805e2c8c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated docs with link to components

- [#343](https://github.com/italia/dev-kit-italia/pull/343) [`e725862`](https://github.com/italia/dev-kit-italia/commit/e7258623365aa6597da53da3c52abeb1bf84521b) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - fixed megamenu styles

- [#320](https://github.com/italia/dev-kit-italia/pull/320) [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-progress component

- [#308](https://github.com/italia/dev-kit-italia/pull/308) [`07eea32`](https://github.com/italia/dev-kit-italia/commit/07eea3205e1cdd19ecd2bd069d337003c5c6f730) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-megamenu component

- Updated dependencies [[`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40), [`22eb901`](https://github.com/italia/dev-kit-italia/commit/22eb901eae2c2a4cae23b981f39ec838805e2c8c), [`37e516b`](https://github.com/italia/dev-kit-italia/commit/37e516ba5750b2d4dd7d13bebdafd4fe778f022d), [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`e725862`](https://github.com/italia/dev-kit-italia/commit/e7258623365aa6597da53da3c52abeb1bf84521b), [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`07eea32`](https://github.com/italia/dev-kit-italia/commit/07eea3205e1cdd19ecd2bd069d337003c5c6f730)]:
  - @italia/navscroll@1.0.0-alpha.7
  - @italia/progress@1.0.0-alpha.7
  - @italia/button@1.0.0-alpha.7
  - @italia/modal@1.0.0-alpha.7
  - @italia/chip@1.0.0-alpha.7
  - @italia/checkbox@1.0.0-alpha.7
  - @italia/toggle@1.0.0-alpha.7
  - @italia/dropdown@1.0.0-alpha.7
  - @italia/popover@1.0.0-alpha.7
  - @italia/select@1.0.0-alpha.7
  - @italia/carousel@1.0.0-alpha.7
  - @italia/video@1.0.0-alpha.7
  - @italia/megamenu@1.0.0-alpha.7
  - @italia/accordion@1.0.0-alpha.7
  - @italia/autocomplete@1.0.0-alpha.7
  - @italia/avatar@1.0.0-alpha.7
  - @italia/back-to-top@1.0.0-alpha.7
  - @italia/breadcrumbs@1.0.0-alpha.7
  - @italia/callout@1.0.0-alpha.7
  - @italia/card@1.0.0-alpha.7
  - @italia/collapse@1.0.0-alpha.7
  - @italia/hero@1.0.0-alpha.7
  - @italia/i18n@1.0.0-alpha.7
  - @italia/icon@1.0.0-alpha.7
  - @italia/input@1.0.0-alpha.7
  - @italia/pagination@1.0.0-alpha.7
  - @italia/radio@1.0.0-alpha.7
  - @italia/rating@1.0.0-alpha.7
  - @italia/section@1.0.0-alpha.7
  - @italia/skiplinks@1.0.0-alpha.7
  - @italia/sticky@1.0.0-alpha.7

### `dropdown`

### Patch Changes

- [`22eb901`](https://github.com/italia/dev-kit-italia/commit/22eb901eae2c2a4cae23b981f39ec838805e2c8c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated docs with link to components

- [#308](https://github.com/italia/dev-kit-italia/pull/308) [`07eea32`](https://github.com/italia/dev-kit-italia/commit/07eea3205e1cdd19ecd2bd069d337003c5c6f730) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-megamenu component

- Updated dependencies [[`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40), [`22eb901`](https://github.com/italia/dev-kit-italia/commit/22eb901eae2c2a4cae23b981f39ec838805e2c8c), [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`07eea32`](https://github.com/italia/dev-kit-italia/commit/07eea3205e1cdd19ecd2bd069d337003c5c6f730)]:
  - @italia/button@1.0.0-alpha.7
  - @italia/globals@1.0.0-alpha.7
  - @italia/popover@1.0.0-alpha.7
  - @italia/icon@1.0.0-alpha.7

### `globals`

### Patch Changes

- [#316](https://github.com/italia/dev-kit-italia/pull/316) [`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-toggle component as an extension of it-checkbox

- Updated dependencies []:
  - @italia/i18n@1.0.0-alpha.7

### `hero`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7
  - @italia/i18n@1.0.0-alpha.7
  - @italia/icon@1.0.0-alpha.7

### `megamenu`

### Patch Changes

- [#343](https://github.com/italia/dev-kit-italia/pull/343) [`e725862`](https://github.com/italia/dev-kit-italia/commit/e7258623365aa6597da53da3c52abeb1bf84521b) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - fixed megamenu styles

- [#308](https://github.com/italia/dev-kit-italia/pull/308) [`07eea32`](https://github.com/italia/dev-kit-italia/commit/07eea3205e1cdd19ecd2bd069d337003c5c6f730) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-megamenu component

- Updated dependencies [[`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40), [`22eb901`](https://github.com/italia/dev-kit-italia/commit/22eb901eae2c2a4cae23b981f39ec838805e2c8c), [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`07eea32`](https://github.com/italia/dev-kit-italia/commit/07eea3205e1cdd19ecd2bd069d337003c5c6f730)]:
  - @italia/button@1.0.0-alpha.7
  - @italia/globals@1.0.0-alpha.7
  - @italia/dropdown@1.0.0-alpha.7
  - @italia/icon@1.0.0-alpha.7

### `modal`

### Patch Changes

- [#320](https://github.com/italia/dev-kit-italia/pull/320) [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-progress component

- [#320](https://github.com/italia/dev-kit-italia/pull/320) [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Removed attribute "icon" from it-button because self-managed

- Updated dependencies [[`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40), [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c)]:
  - @italia/button@1.0.0-alpha.7
  - @italia/globals@1.0.0-alpha.7
  - @italia/icon@1.0.0-alpha.7

### `navscroll`

### Patch Changes

- [#320](https://github.com/italia/dev-kit-italia/pull/320) [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-progress component

- [#320](https://github.com/italia/dev-kit-italia/pull/320) [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Removed attribute "icon" from it-button because self-managed

- Updated dependencies [[`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40), [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c)]:
  - @italia/button@1.0.0-alpha.7
  - @italia/modal@1.0.0-alpha.7
  - @italia/globals@1.0.0-alpha.7
  - @italia/icon@1.0.0-alpha.7

### `pagination`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7

### `popover`

### Patch Changes

- [`22eb901`](https://github.com/italia/dev-kit-italia/commit/22eb901eae2c2a4cae23b981f39ec838805e2c8c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated docs with link to components

- [#308](https://github.com/italia/dev-kit-italia/pull/308) [`07eea32`](https://github.com/italia/dev-kit-italia/commit/07eea3205e1cdd19ecd2bd069d337003c5c6f730) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-megamenu component

- Updated dependencies [[`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40), [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c)]:
  - @italia/button@1.0.0-alpha.7
  - @italia/globals@1.0.0-alpha.7

### `progress`

### Patch Changes

- [#320](https://github.com/italia/dev-kit-italia/pull/320) [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-progress component

- [#320](https://github.com/italia/dev-kit-italia/pull/320) [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-progress component

- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7

### `radio`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7

### `rating`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7
  - @italia/i18n@1.0.0-alpha.7
  - @italia/icon@1.0.0-alpha.7
  - @italia/radio@1.0.0-alpha.7

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7

### `select`

### Patch Changes

- [`22eb901`](https://github.com/italia/dev-kit-italia/commit/22eb901eae2c2a4cae23b981f39ec838805e2c8c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated docs with link to components

- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7
  - @italia/i18n@1.0.0-alpha.7
  - @italia/icon@1.0.0-alpha.7

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/globals@1.0.0-alpha.7

### `toggle`

### Patch Changes

- [#316](https://github.com/italia/dev-kit-italia/pull/316) [`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-toggle component as an extension of it-checkbox

- Updated dependencies [[`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40)]:
  - @italia/checkbox@1.0.0-alpha.7
  - @italia/globals@1.0.0-alpha.7
  - @italia/i18n@1.0.0-alpha.7

### `video`

### Minor Changes

- [#307](https://github.com/italia/dev-kit-italia/pull/307) [`37e516b`](https://github.com/italia/dev-kit-italia/commit/37e516ba5750b2d4dd7d13bebdafd4fe778f022d) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added Carousel component

### Patch Changes

- Updated dependencies [[`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c), [`572df4d`](https://github.com/italia/dev-kit-italia/commit/572df4dfe4e249cc98aa6650a2bf8f9726794f40), [`8373579`](https://github.com/italia/dev-kit-italia/commit/83735794eec3ec027554983823830cb28fe3b68c)]:
  - @italia/button@1.0.0-alpha.7
  - @italia/checkbox@1.0.0-alpha.7
  - @italia/globals@1.0.0-alpha.7
  - @italia/i18n@1.0.0-alpha.7
  - @italia/icon@1.0.0-alpha.7

## 1.0.0-alpha.6

### `accordion`

### Patch Changes

- [#299](https://github.com/italia/dev-kit-italia/pull/299) [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Enhanced docs

- Updated dependencies [[`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46)]:
  - @italia/collapse@1.0.0-alpha.6
  - @italia/button@1.0.0-alpha.6
  - @italia/icon@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46)]:
  - @italia/icon@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6
  - @italia/i18n@1.0.0-alpha.6

### `avatar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46)]:
  - @italia/icon@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6
  - @italia/i18n@1.0.0-alpha.6

### `back-to-top`

### Patch Changes

- [#299](https://github.com/italia/dev-kit-italia/pull/299) [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Enhanced docs

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.6

### `breadcrumbs`

### Patch Changes

- [#299](https://github.com/italia/dev-kit-italia/pull/299) [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Enhanced docs

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.6

### `button`

### Patch Changes

- [#299](https://github.com/italia/dev-kit-italia/pull/299) [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Enhanced docs

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.6

### `callout`

### Patch Changes

- [#299](https://github.com/italia/dev-kit-italia/pull/299) [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Enhanced docs

- Updated dependencies [[`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46)]:
  - @italia/collapse@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6

### `card`

### Minor Changes

- [#261](https://github.com/italia/dev-kit-italia/pull/261) [`36ea0c7`](https://github.com/italia/dev-kit-italia/commit/36ea0c7371522af5d50794d6657e8e65ecabea49) Thanks [@pnicolli](https://github.com/pnicolli)! - Added card component

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.6

### `checkbox`

### Patch Changes

- [#283](https://github.com/italia/dev-kit-italia/pull/283) [`efd4340`](https://github.com/italia/dev-kit-italia/commit/efd4340195ebe84a8a8135035125b83db56172d0) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed checkbox focus styles on click

- [#286](https://github.com/italia/dev-kit-italia/pull/286) [`01aa2d7`](https://github.com/italia/dev-kit-italia/commit/01aa2d7850660d72c6e09a6b1118005fd75f9420) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - fixed help text, label styles and focous on checkbox group"

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.6
  - @italia/i18n@1.0.0-alpha.6

### `chip`

### Patch Changes

- [#299](https://github.com/italia/dev-kit-italia/pull/299) [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Enhanced docs

- Updated dependencies [[`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46)]:
  - @italia/button@1.0.0-alpha.6
  - @italia/icon@1.0.0-alpha.6
  - @italia/avatar@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6

### `collapse`

### Patch Changes

- [#299](https://github.com/italia/dev-kit-italia/pull/299) [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Enhanced docs

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.6

### `dev-kit-italia`

### Minor Changes

- [#261](https://github.com/italia/dev-kit-italia/pull/261) [`36ea0c7`](https://github.com/italia/dev-kit-italia/commit/36ea0c7371522af5d50794d6657e8e65ecabea49) Thanks [@pnicolli](https://github.com/pnicolli)! - Added card component

- [#270](https://github.com/italia/dev-kit-italia/pull/270) [`7c3f181`](https://github.com/italia/dev-kit-italia/commit/7c3f18160ed0ef3a0aa1b058cb22d0911cff74fd) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add Tables HTML documentation

### Patch Changes

- [#273](https://github.com/italia/dev-kit-italia/pull/273) [`fc1c229`](https://github.com/italia/dev-kit-italia/commit/fc1c229cb2229c5ea290c3068c59f3daac84ca7d) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added Hero component

- [#289](https://github.com/italia/dev-kit-italia/pull/289) [`4a4577c`](https://github.com/italia/dev-kit-italia/commit/4a4577c727cb224b74123e2298ea416a5eb9e0a7) Thanks [@danielenole](https://github.com/danielenole)! - Enhanced docs

- Updated dependencies [[`efd4340`](https://github.com/italia/dev-kit-italia/commit/efd4340195ebe84a8a8135035125b83db56172d0), [`36ea0c7`](https://github.com/italia/dev-kit-italia/commit/36ea0c7371522af5d50794d6657e8e65ecabea49), [`d2d9687`](https://github.com/italia/dev-kit-italia/commit/d2d9687c8baacc655c2dd9aa6fcd938f46b8f4a3), [`fc1c229`](https://github.com/italia/dev-kit-italia/commit/fc1c229cb2229c5ea290c3068c59f3daac84ca7d), [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46), [`01aa2d7`](https://github.com/italia/dev-kit-italia/commit/01aa2d7850660d72c6e09a6b1118005fd75f9420), [`1a76d13`](https://github.com/italia/dev-kit-italia/commit/1a76d13c61c4836508ccdf54ccc018114c7408cb), [`b0d65d7`](https://github.com/italia/dev-kit-italia/commit/b0d65d724a42c92d92e2f09b8c061a00bdaa0492), [`526c4d8`](https://github.com/italia/dev-kit-italia/commit/526c4d8f13a6974d6290f7ca9726fac349218fc5), [`4a4577c`](https://github.com/italia/dev-kit-italia/commit/4a4577c727cb224b74123e2298ea416a5eb9e0a7)]:
  - @italia/checkbox@1.0.0-alpha.6
  - @italia/card@1.0.0-alpha.6
  - @italia/input@1.0.0-alpha.6
  - @italia/radio@1.0.0-alpha.6
  - @italia/video@1.0.0-alpha.6
  - @italia/hero@1.0.0-alpha.6
  - @italia/back-to-top@1.0.0-alpha.6
  - @italia/breadcrumbs@1.0.0-alpha.6
  - @italia/accordion@1.0.0-alpha.6
  - @italia/navscroll@1.0.0-alpha.6
  - @italia/collapse@1.0.0-alpha.6
  - @italia/callout@1.0.0-alpha.6
  - @italia/section@1.0.0-alpha.6
  - @italia/button@1.0.0-alpha.6
  - @italia/rating@1.0.0-alpha.6
  - @italia/chip@1.0.0-alpha.6
  - @italia/icon@1.0.0-alpha.6
  - @italia/modal@1.0.0-alpha.6
  - @italia/sticky@1.0.0-alpha.6
  - @italia/dropdown@1.0.0-alpha.6
  - @italia/pagination@1.0.0-alpha.6
  - @italia/autocomplete@1.0.0-alpha.6
  - @italia/avatar@1.0.0-alpha.6
  - @italia/i18n@1.0.0-alpha.6
  - @italia/popover@1.0.0-alpha.6
  - @italia/select@1.0.0-alpha.6
  - @italia/skiplinks@1.0.0-alpha.6

### `dropdown`

### Patch Changes

- [`526c4d8`](https://github.com/italia/dev-kit-italia/commit/526c4d8f13a6974d6290f7ca9726fac349218fc5) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed styles

- Updated dependencies [[`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46)]:
  - @italia/button@1.0.0-alpha.6
  - @italia/icon@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6
  - @italia/popover@1.0.0-alpha.6

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-alpha.6

### `hero`

### Major Changes

- [#273](https://github.com/italia/dev-kit-italia/pull/273) [`fc1c229`](https://github.com/italia/dev-kit-italia/commit/fc1c229cb2229c5ea290c3068c59f3daac84ca7d) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added Hero component

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.6

### `icon`

### Patch Changes

- [#299](https://github.com/italia/dev-kit-italia/pull/299) [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Enhanced docs

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.6

### `input`

### Patch Changes

- [#280](https://github.com/italia/dev-kit-italia/pull/280) [`d2d9687`](https://github.com/italia/dev-kit-italia/commit/d2d9687c8baacc655c2dd9aa6fcd938f46b8f4a3) Thanks [@pnicolli](https://github.com/pnicolli)! - Updated names in the docs to be consistent with UI Kit

- [#289](https://github.com/italia/dev-kit-italia/pull/289) [`4a4577c`](https://github.com/italia/dev-kit-italia/commit/4a4577c727cb224b74123e2298ea416a5eb9e0a7) Thanks [@danielenole](https://github.com/danielenole)! - Enhanced docs

- Updated dependencies [[`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46)]:
  - @italia/icon@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6
  - @italia/i18n@1.0.0-alpha.6

### `modal`

### Minor Changes

- [#274](https://github.com/italia/dev-kit-italia/pull/274) [`1a76d13`](https://github.com/italia/dev-kit-italia/commit/1a76d13c61c4836508ccdf54ccc018114c7408cb) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Update it-modal docs

### Patch Changes

- Updated dependencies [[`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46)]:
  - @italia/button@1.0.0-alpha.6
  - @italia/icon@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6

### `navscroll`

### Patch Changes

- [#299](https://github.com/italia/dev-kit-italia/pull/299) [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Enhanced docs

- Updated dependencies [[`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46), [`1a76d13`](https://github.com/italia/dev-kit-italia/commit/1a76d13c61c4836508ccdf54ccc018114c7408cb)]:
  - @italia/button@1.0.0-alpha.6
  - @italia/icon@1.0.0-alpha.6
  - @italia/modal@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6

### `pagination`

### Patch Changes

- [#289](https://github.com/italia/dev-kit-italia/pull/289) [`4a4577c`](https://github.com/italia/dev-kit-italia/commit/4a4577c727cb224b74123e2298ea416a5eb9e0a7) Thanks [@danielenole](https://github.com/danielenole)! - Enhanced docs

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.6

### `popover`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46)]:
  - @italia/button@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6

### `progress`

### Minor Changes

- Added unified progress indicator component `it-progress` with `type="bar" | "donut" | "spinner"`.

### Patch Changes

- Updated dependencies:
  - @italia/globals@1.0.0-alpha.6

### `radio`

### Patch Changes

- [#280](https://github.com/italia/dev-kit-italia/pull/280) [`d2d9687`](https://github.com/italia/dev-kit-italia/commit/d2d9687c8baacc655c2dd9aa6fcd938f46b8f4a3) Thanks [@pnicolli](https://github.com/pnicolli)! - Updated names in the docs to be consistent with UI Kit

- [#299](https://github.com/italia/dev-kit-italia/pull/299) [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Enhanced docs

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.6

### `rating`

### Patch Changes

- [#299](https://github.com/italia/dev-kit-italia/pull/299) [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Enhanced docs

- Updated dependencies [[`d2d9687`](https://github.com/italia/dev-kit-italia/commit/d2d9687c8baacc655c2dd9aa6fcd938f46b8f4a3), [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46)]:
  - @italia/radio@1.0.0-alpha.6
  - @italia/icon@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6
  - @italia/i18n@1.0.0-alpha.6

### `section`

### Patch Changes

- [#299](https://github.com/italia/dev-kit-italia/pull/299) [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Enhanced docs

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.6

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46)]:
  - @italia/icon@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6
  - @italia/i18n@1.0.0-alpha.6

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.6

### `sticky`

### Minor Changes

- [#269](https://github.com/italia/dev-kit-italia/pull/269) [`b0d65d7`](https://github.com/italia/dev-kit-italia/commit/b0d65d724a42c92d92e2f09b8c061a00bdaa0492) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Move stories to mdx format and fix broken link

### Patch Changes

- [#289](https://github.com/italia/dev-kit-italia/pull/289) [`4a4577c`](https://github.com/italia/dev-kit-italia/commit/4a4577c727cb224b74123e2298ea416a5eb9e0a7) Thanks [@danielenole](https://github.com/danielenole)! - Enhanced docs

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.6

### `video`

### Patch Changes

- [#280](https://github.com/italia/dev-kit-italia/pull/280) [`d2d9687`](https://github.com/italia/dev-kit-italia/commit/d2d9687c8baacc655c2dd9aa6fcd938f46b8f4a3) Thanks [@pnicolli](https://github.com/pnicolli)! - Updated names in the docs to be consistent with UI Kit

- [#299](https://github.com/italia/dev-kit-italia/pull/299) [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Enhanced docs

- Updated dependencies [[`efd4340`](https://github.com/italia/dev-kit-italia/commit/efd4340195ebe84a8a8135035125b83db56172d0), [`e556822`](https://github.com/italia/dev-kit-italia/commit/e55682290e80bcfc68cd8d835d96b77abd276b46), [`01aa2d7`](https://github.com/italia/dev-kit-italia/commit/01aa2d7850660d72c6e09a6b1118005fd75f9420)]:
  - @italia/checkbox@1.0.0-alpha.6
  - @italia/button@1.0.0-alpha.6
  - @italia/icon@1.0.0-alpha.6
  - @italia/globals@1.0.0-alpha.6
  - @italia/i18n@1.0.0-alpha.6

## 1.0.0-alpha.5

### `accordion`

### Patch Changes

- [#251](https://github.com/italia/dev-kit-italia/pull/251) [`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed design-tokens

- [`f8d05ee`](https://github.com/italia/dev-kit-italia/commit/f8d05eed0c38744e77788499175ec85901c4e092) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed some stories

- Updated dependencies [[`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e), [`1c1e6e8`](https://github.com/italia/dev-kit-italia/commit/1c1e6e813afe73fe15229a83bc445e59041af86e), [`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`f8d05ee`](https://github.com/italia/dev-kit-italia/commit/f8d05eed0c38744e77788499175ec85901c4e092)]:
  - @italia/collapse@1.0.0-alpha.5
  - @italia/globals@1.0.0-alpha.5
  - @italia/button@1.0.0-alpha.5
  - @italia/icon@1.0.0-alpha.5

### `autocomplete`

### Minor Changes

- [#255](https://github.com/italia/dev-kit-italia/pull/255) [`7e9a9be`](https://github.com/italia/dev-kit-italia/commit/7e9a9be9346207bcc8be4760662b1cee4aa620cf) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add it-autocomplete component

### Patch Changes

- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`18e1e61`](https://github.com/italia/dev-kit-italia/commit/18e1e61c9e999713ffc1965a547d08919808dc77)]:
  - @italia/globals@1.0.0-alpha.5
  - @italia/i18n@1.0.0-alpha.5
  - @italia/icon@1.0.0-alpha.5

### `avatar`

### Patch Changes

- [#251](https://github.com/italia/dev-kit-italia/pull/251) [`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed design-tokens

- [`f8d05ee`](https://github.com/italia/dev-kit-italia/commit/f8d05eed0c38744e77788499175ec85901c4e092) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed some stories

- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`18e1e61`](https://github.com/italia/dev-kit-italia/commit/18e1e61c9e999713ffc1965a547d08919808dc77)]:
  - @italia/globals@1.0.0-alpha.5
  - @italia/i18n@1.0.0-alpha.5
  - @italia/icon@1.0.0-alpha.5

### `back-to-top`

### Minor Changes

- [#212](https://github.com/italia/dev-kit-italia/pull/212) [`16a09a0`](https://github.com/italia/dev-kit-italia/commit/16a09a09cbd8af4596c44ed3d58a925cf9c3cc95) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-back-to-top component

### Patch Changes

- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f)]:
  - @italia/globals@1.0.0-alpha.5

### `breadcrumbs`

### Minor Changes

- [#145](https://github.com/italia/dev-kit-italia/pull/145) [`a1a7f34`](https://github.com/italia/dev-kit-italia/commit/a1a7f343c9374374aae7d49ec90bc16077d41ea8) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added breadcrumbs component

### Patch Changes

- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f)]:
  - @italia/globals@1.0.0-alpha.5

### `button`

### Patch Changes

- [`f8d05ee`](https://github.com/italia/dev-kit-italia/commit/f8d05eed0c38744e77788499175ec85901c4e092) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed some stories

- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f)]:
  - @italia/globals@1.0.0-alpha.5

### `callout`

### Minor Changes

- [#146](https://github.com/italia/dev-kit-italia/pull/146) [`a9a5365`](https://github.com/italia/dev-kit-italia/commit/a9a53659c168f846f344129d6b78f974942a8dce) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added callout component

### Patch Changes

- Updated dependencies [[`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e), [`1c1e6e8`](https://github.com/italia/dev-kit-italia/commit/1c1e6e813afe73fe15229a83bc445e59041af86e), [`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f)]:
  - @italia/collapse@1.0.0-alpha.5
  - @italia/globals@1.0.0-alpha.5

### `checkbox`

### Minor Changes

- [#238](https://github.com/italia/dev-kit-italia/pull/238) [`d53c48c`](https://github.com/italia/dev-kit-italia/commit/d53c48cae3b8d524f465e47070ecf8e6a2358510) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-select component

### Patch Changes

- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`18e1e61`](https://github.com/italia/dev-kit-italia/commit/18e1e61c9e999713ffc1965a547d08919808dc77)]:
  - @italia/globals@1.0.0-alpha.5
  - @italia/i18n@1.0.0-alpha.5

### `chip`

### Patch Changes

- [#251](https://github.com/italia/dev-kit-italia/pull/251) [`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed design-tokens

- [#230](https://github.com/italia/dev-kit-italia/pull/230) [`18e1e61`](https://github.com/italia/dev-kit-italia/commit/18e1e61c9e999713ffc1965a547d08919808dc77) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added input type="time" doc and examples

- Updated dependencies [[`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e), [`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`f8d05ee`](https://github.com/italia/dev-kit-italia/commit/f8d05eed0c38744e77788499175ec85901c4e092)]:
  - @italia/avatar@1.0.0-alpha.5
  - @italia/globals@1.0.0-alpha.5
  - @italia/button@1.0.0-alpha.5
  - @italia/icon@1.0.0-alpha.5

### `collapse`

### Minor Changes

- [#254](https://github.com/italia/dev-kit-italia/pull/254) [`1c1e6e8`](https://github.com/italia/dev-kit-italia/commit/1c1e6e813afe73fe15229a83bc445e59041af86e) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fix Voiceover specific issues in collapse component

### Patch Changes

- [#251](https://github.com/italia/dev-kit-italia/pull/251) [`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed design-tokens

- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f)]:
  - @italia/globals@1.0.0-alpha.5

### `dev-kit-italia`

### Minor Changes

- [#228](https://github.com/italia/dev-kit-italia/pull/228) [`13c773f`](https://github.com/italia/dev-kit-italia/commit/13c773fa2aee43082c8af460cb7a5a72803bab4e) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added Forward documentation

- [#147](https://github.com/italia/dev-kit-italia/pull/147) [`7e0ab9c`](https://github.com/italia/dev-kit-italia/commit/7e0ab9c8235bbe58eec625fa8bb1b9ee05b0c388) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added Go Back documentation

- [#236](https://github.com/italia/dev-kit-italia/pull/236) [`7a6fa3d`](https://github.com/italia/dev-kit-italia/commit/7a6fa3dcbabbb85ed638c1daba4501c45f47966e) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added Pagination component

- [#212](https://github.com/italia/dev-kit-italia/pull/212) [`16a09a0`](https://github.com/italia/dev-kit-italia/commit/16a09a09cbd8af4596c44ed3d58a925cf9c3cc95) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-back-to-top component

- [#135](https://github.com/italia/dev-kit-italia/pull/135) [`9fc2b8c`](https://github.com/italia/dev-kit-italia/commit/9fc2b8c2890e6139f2892490eb43f330da3cdb38) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added rating component

- [#152](https://github.com/italia/dev-kit-italia/pull/152) [`c8f2aa6`](https://github.com/italia/dev-kit-italia/commit/c8f2aa6e6a23bfc21a514bc35eae88d63edfb8cb) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - feat: added overlay docs

- [#225](https://github.com/italia/dev-kit-italia/pull/225) [`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added modal component

- [#145](https://github.com/italia/dev-kit-italia/pull/145) [`a1a7f34`](https://github.com/italia/dev-kit-italia/commit/a1a7f343c9374374aae7d49ec90bc16077d41ea8) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added breadcrumbs component

- [#255](https://github.com/italia/dev-kit-italia/pull/255) [`7e9a9be`](https://github.com/italia/dev-kit-italia/commit/7e9a9be9346207bcc8be4760662b1cee4aa620cf) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add it-autocomplete component

- [#146](https://github.com/italia/dev-kit-italia/pull/146) [`a9a5365`](https://github.com/italia/dev-kit-italia/commit/a9a53659c168f846f344129d6b78f974942a8dce) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added callout component

- [#133](https://github.com/italia/dev-kit-italia/pull/133) [`5be67a2`](https://github.com/italia/dev-kit-italia/commit/5be67a2c1c2b5515ff66298fdcff046c5d44641b) Thanks [@pnicolli](https://github.com/pnicolli)! - Added list component

- [#238](https://github.com/italia/dev-kit-italia/pull/238) [`d53c48c`](https://github.com/italia/dev-kit-italia/commit/d53c48cae3b8d524f465e47070ecf8e6a2358510) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-select component

- [#265](https://github.com/italia/dev-kit-italia/pull/265) [`179d7b8`](https://github.com/italia/dev-kit-italia/commit/179d7b814d9debfbe325e14593ff86ace4c4be34) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Updated Back docs and examples

- [#250](https://github.com/italia/dev-kit-italia/pull/250) [`883d4d9`](https://github.com/italia/dev-kit-italia/commit/883d4d9d56a4810eb38c5d72cc42d872bc8fe619) Thanks [@pnicolli](https://github.com/pnicolli)! - Added Alert component

### Patch Changes

- [#251](https://github.com/italia/dev-kit-italia/pull/251) [`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed design-tokens

- [#129](https://github.com/italia/dev-kit-italia/pull/129) [`0b53eba`](https://github.com/italia/dev-kit-italia/commit/0b53ebabfead90e66cc621c9e3ed4d1b0296554d) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Popover documentation and global styling

- [`f8d05ee`](https://github.com/italia/dev-kit-italia/commit/f8d05eed0c38744e77788499175ec85901c4e092) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed some stories

- Updated dependencies [[`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e), [`7a6fa3d`](https://github.com/italia/dev-kit-italia/commit/7a6fa3dcbabbb85ed638c1daba4501c45f47966e), [`16a09a0`](https://github.com/italia/dev-kit-italia/commit/16a09a09cbd8af4596c44ed3d58a925cf9c3cc95), [`9fc2b8c`](https://github.com/italia/dev-kit-italia/commit/9fc2b8c2890e6139f2892490eb43f330da3cdb38), [`1c1e6e8`](https://github.com/italia/dev-kit-italia/commit/1c1e6e813afe73fe15229a83bc445e59041af86e), [`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`a1a7f34`](https://github.com/italia/dev-kit-italia/commit/a1a7f343c9374374aae7d49ec90bc16077d41ea8), [`7e9a9be`](https://github.com/italia/dev-kit-italia/commit/7e9a9be9346207bcc8be4760662b1cee4aa620cf), [`a9a5365`](https://github.com/italia/dev-kit-italia/commit/a9a53659c168f846f344129d6b78f974942a8dce), [`0b53eba`](https://github.com/italia/dev-kit-italia/commit/0b53ebabfead90e66cc621c9e3ed4d1b0296554d), [`d53c48c`](https://github.com/italia/dev-kit-italia/commit/d53c48cae3b8d524f465e47070ecf8e6a2358510), [`18e1e61`](https://github.com/italia/dev-kit-italia/commit/18e1e61c9e999713ffc1965a547d08919808dc77), [`f8d05ee`](https://github.com/italia/dev-kit-italia/commit/f8d05eed0c38744e77788499175ec85901c4e092)]:
  - @italia/accordion@1.0.0-alpha.5
  - @italia/collapse@1.0.0-alpha.5
  - @italia/popover@1.0.0-alpha.5
  - @italia/section@1.0.0-alpha.5
  - @italia/avatar@1.0.0-alpha.5
  - @italia/input@1.0.0-alpha.5
  - @italia/radio@1.0.0-alpha.5
  - @italia/video@1.0.0-alpha.5
  - @italia/chip@1.0.0-alpha.5
  - @italia/pagination@1.0.0-alpha.5
  - @italia/back-to-top@1.0.0-alpha.5
  - @italia/rating@1.0.0-alpha.5
  - @italia/modal@1.0.0-alpha.5
  - @italia/breadcrumbs@1.0.0-alpha.5
  - @italia/autocomplete@1.0.0-alpha.5
  - @italia/callout@1.0.0-alpha.5
  - @italia/checkbox@1.0.0-alpha.5
  - @italia/select@1.0.0-alpha.5
  - @italia/dropdown@1.0.0-alpha.5
  - @italia/i18n@1.0.0-alpha.5
  - @italia/button@1.0.0-alpha.5
  - @italia/navscroll@1.0.0-alpha.5
  - @italia/icon@1.0.0-alpha.5
  - @italia/skiplinks@1.0.0-alpha.5
  - @italia/sticky@1.0.0-alpha.5

### `dropdown`

### Patch Changes

- [#230](https://github.com/italia/dev-kit-italia/pull/230) [`18e1e61`](https://github.com/italia/dev-kit-italia/commit/18e1e61c9e999713ffc1965a547d08919808dc77) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added input type="time" doc and examples

- Updated dependencies [[`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e), [`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`0b53eba`](https://github.com/italia/dev-kit-italia/commit/0b53ebabfead90e66cc621c9e3ed4d1b0296554d), [`f8d05ee`](https://github.com/italia/dev-kit-italia/commit/f8d05eed0c38744e77788499175ec85901c4e092)]:
  - @italia/popover@1.0.0-alpha.5
  - @italia/globals@1.0.0-alpha.5
  - @italia/button@1.0.0-alpha.5
  - @italia/icon@1.0.0-alpha.5

### `globals`

### Minor Changes

- [#225](https://github.com/italia/dev-kit-italia/pull/225) [`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added modal component

### Patch Changes

- Updated dependencies [[`18e1e61`](https://github.com/italia/dev-kit-italia/commit/18e1e61c9e999713ffc1965a547d08919808dc77)]:
  - @italia/i18n@1.0.0-alpha.5

### `i18n`

### Patch Changes

- [#230](https://github.com/italia/dev-kit-italia/pull/230) [`18e1e61`](https://github.com/italia/dev-kit-italia/commit/18e1e61c9e999713ffc1965a547d08919808dc77) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added input type="time" doc and examples

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f)]:
  - @italia/globals@1.0.0-alpha.5

### `input`

### Minor Changes

- [#238](https://github.com/italia/dev-kit-italia/pull/238) [`d53c48c`](https://github.com/italia/dev-kit-italia/commit/d53c48cae3b8d524f465e47070ecf8e6a2358510) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-select component

- [#230](https://github.com/italia/dev-kit-italia/pull/230) [`18e1e61`](https://github.com/italia/dev-kit-italia/commit/18e1e61c9e999713ffc1965a547d08919808dc77) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added input type="time" doc and examples

### Patch Changes

- [#251](https://github.com/italia/dev-kit-italia/pull/251) [`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed design-tokens

- [`f8d05ee`](https://github.com/italia/dev-kit-italia/commit/f8d05eed0c38744e77788499175ec85901c4e092) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed some stories

- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`18e1e61`](https://github.com/italia/dev-kit-italia/commit/18e1e61c9e999713ffc1965a547d08919808dc77)]:
  - @italia/globals@1.0.0-alpha.5
  - @italia/i18n@1.0.0-alpha.5
  - @italia/icon@1.0.0-alpha.5

### `modal`

### Minor Changes

- [#225](https://github.com/italia/dev-kit-italia/pull/225) [`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added modal component

### Patch Changes

- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`f8d05ee`](https://github.com/italia/dev-kit-italia/commit/f8d05eed0c38744e77788499175ec85901c4e092)]:
  - @italia/globals@1.0.0-alpha.5
  - @italia/button@1.0.0-alpha.5
  - @italia/icon@1.0.0-alpha.5

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

### `navscroll`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`f8d05ee`](https://github.com/italia/dev-kit-italia/commit/f8d05eed0c38744e77788499175ec85901c4e092)]:
  - @italia/globals@1.0.0-alpha.5
  - @italia/modal@1.0.0-alpha.5
  - @italia/button@1.0.0-alpha.5
  - @italia/icon@1.0.0-alpha.5

### `pagination`

### Minor Changes

- [#236](https://github.com/italia/dev-kit-italia/pull/236) [`7a6fa3d`](https://github.com/italia/dev-kit-italia/commit/7a6fa3dcbabbb85ed638c1daba4501c45f47966e) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added Pagination component

### Patch Changes

- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f)]:
  - @italia/globals@1.0.0-alpha.5

### `popover`

### Patch Changes

- [#251](https://github.com/italia/dev-kit-italia/pull/251) [`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed design-tokens

- [#129](https://github.com/italia/dev-kit-italia/pull/129) [`0b53eba`](https://github.com/italia/dev-kit-italia/commit/0b53ebabfead90e66cc621c9e3ed4d1b0296554d) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Popover documentation and global styling

- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`f8d05ee`](https://github.com/italia/dev-kit-italia/commit/f8d05eed0c38744e77788499175ec85901c4e092)]:
  - @italia/globals@1.0.0-alpha.5
  - @italia/button@1.0.0-alpha.5

### `radio`

### Minor Changes

- [#135](https://github.com/italia/dev-kit-italia/pull/135) [`9fc2b8c`](https://github.com/italia/dev-kit-italia/commit/9fc2b8c2890e6139f2892490eb43f330da3cdb38) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added rating component

### Patch Changes

- [#251](https://github.com/italia/dev-kit-italia/pull/251) [`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed design-tokens

- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f)]:
  - @italia/globals@1.0.0-alpha.5

### `rating`

### Minor Changes

- [#135](https://github.com/italia/dev-kit-italia/pull/135) [`9fc2b8c`](https://github.com/italia/dev-kit-italia/commit/9fc2b8c2890e6139f2892490eb43f330da3cdb38) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added rating component

### Patch Changes

- Updated dependencies [[`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e), [`9fc2b8c`](https://github.com/italia/dev-kit-italia/commit/9fc2b8c2890e6139f2892490eb43f330da3cdb38), [`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`18e1e61`](https://github.com/italia/dev-kit-italia/commit/18e1e61c9e999713ffc1965a547d08919808dc77)]:
  - @italia/radio@1.0.0-alpha.5
  - @italia/globals@1.0.0-alpha.5
  - @italia/i18n@1.0.0-alpha.5
  - @italia/icon@1.0.0-alpha.5

### `section`

### Patch Changes

- [#251](https://github.com/italia/dev-kit-italia/pull/251) [`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed design-tokens

- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f)]:
  - @italia/globals@1.0.0-alpha.5

### `select`

### Minor Changes

- [#238](https://github.com/italia/dev-kit-italia/pull/238) [`d53c48c`](https://github.com/italia/dev-kit-italia/commit/d53c48cae3b8d524f465e47070ecf8e6a2358510) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-select component

### Patch Changes

- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`18e1e61`](https://github.com/italia/dev-kit-italia/commit/18e1e61c9e999713ffc1965a547d08919808dc77)]:
  - @italia/globals@1.0.0-alpha.5
  - @italia/i18n@1.0.0-alpha.5
  - @italia/icon@1.0.0-alpha.5

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f)]:
  - @italia/globals@1.0.0-alpha.5

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f)]:
  - @italia/globals@1.0.0-alpha.5

### `video`

### Patch Changes

- [#251](https://github.com/italia/dev-kit-italia/pull/251) [`21e8180`](https://github.com/italia/dev-kit-italia/commit/21e8180e49b83ca2be70d69e952a52d2e563b29e) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed design-tokens

- [`f8d05ee`](https://github.com/italia/dev-kit-italia/commit/f8d05eed0c38744e77788499175ec85901c4e092) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated bootstrap-italia and fixed some stories

- Updated dependencies [[`57f1319`](https://github.com/italia/dev-kit-italia/commit/57f1319bb9db5d1b4a5811ccf16e46cc09e83e8f), [`d53c48c`](https://github.com/italia/dev-kit-italia/commit/d53c48cae3b8d524f465e47070ecf8e6a2358510), [`18e1e61`](https://github.com/italia/dev-kit-italia/commit/18e1e61c9e999713ffc1965a547d08919808dc77), [`f8d05ee`](https://github.com/italia/dev-kit-italia/commit/f8d05eed0c38744e77788499175ec85901c4e092)]:
  - @italia/globals@1.0.0-alpha.5
  - @italia/checkbox@1.0.0-alpha.5
  - @italia/i18n@1.0.0-alpha.5
  - @italia/button@1.0.0-alpha.5
  - @italia/icon@1.0.0-alpha.5

## 1.0.0-alpha.4

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.4
  - @italia/collapse@1.0.0-alpha.4
  - @italia/globals@1.0.0-alpha.4
  - @italia/icon@1.0.0-alpha.4

### `avatar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.4
  - @italia/i18n@1.0.0-alpha.4
  - @italia/icon@1.0.0-alpha.4

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.4

### `checkbox`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.4
  - @italia/i18n@1.0.0-alpha.4

### `chip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-alpha.4
  - @italia/button@1.0.0-alpha.4
  - @italia/globals@1.0.0-alpha.4
  - @italia/icon@1.0.0-alpha.4

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.4

### `dev-kit-italia`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`7207967`](https://github.com/italia/dev-kit-italia/commit/7207967288d520767efd5c79908d6526e0f5219e)]:
  - @italia/sticky@1.0.0-alpha.4
  - @italia/accordion@1.0.0-alpha.4
  - @italia/avatar@1.0.0-alpha.4
  - @italia/button@1.0.0-alpha.4
  - @italia/checkbox@1.0.0-alpha.4
  - @italia/chip@1.0.0-alpha.4
  - @italia/collapse@1.0.0-alpha.4
  - @italia/dropdown@1.0.0-alpha.4
  - @italia/i18n@1.0.0-alpha.4
  - @italia/icon@1.0.0-alpha.4
  - @italia/input@1.0.0-alpha.4
  - @italia/popover@1.0.0-alpha.4
  - @italia/radio@1.0.0-alpha.4
  - @italia/section@1.0.0-alpha.4
  - @italia/skiplinks@1.0.0-alpha.4
  - @italia/video@1.0.0-alpha.4

### `dropdown`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.4
  - @italia/globals@1.0.0-alpha.4
  - @italia/icon@1.0.0-alpha.4
  - @italia/popover@1.0.0-alpha.4

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-alpha.4

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.4

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.4
  - @italia/i18n@1.0.0-alpha.4
  - @italia/icon@1.0.0-alpha.4

### `popover`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.4
  - @italia/globals@1.0.0-alpha.4

### `radio`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.4

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.4

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.4

### `sticky`

### Patch Changes

- [#239](https://github.com/italia/dev-kit-italia/pull/239) [`7207967`](https://github.com/italia/dev-kit-italia/commit/7207967288d520767efd5c79908d6526e0f5219e) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fixed readme for installation

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.4

### `video`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.4
  - @italia/checkbox@1.0.0-alpha.4
  - @italia/globals@1.0.0-alpha.4
  - @italia/i18n@1.0.0-alpha.4
  - @italia/icon@1.0.0-alpha.4

## 1.0.0-alpha.3

### `accordion`

### Minor Changes

- [#134](https://github.com/italia/dev-kit-italia/pull/134) [`7b3fd82`](https://github.com/italia/dev-kit-italia/commit/7b3fd821de6675e5f96acd0956e3560ae3d863c8) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added collapse component

### Patch Changes

- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`d0312a7`](https://github.com/italia/dev-kit-italia/commit/d0312a7af33f7fa0bca62e3500a1f2babb760775), [`d7e298e`](https://github.com/italia/dev-kit-italia/commit/d7e298e8382243a8103dbd687e8bc794a25553b5), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`aa2bae9`](https://github.com/italia/dev-kit-italia/commit/aa2bae9f2687f31efbff1d94fb5edafa87882761), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2), [`7b3fd82`](https://github.com/italia/dev-kit-italia/commit/7b3fd821de6675e5f96acd0956e3560ae3d863c8)]:
  - @italia/globals@1.0.0-alpha.3
  - @italia/button@1.0.0-alpha.3
  - @italia/icon@1.0.0-alpha.3
  - @italia/collapse@1.0.0-alpha.3

### `avatar`

### Minor Changes

- [#213](https://github.com/italia/dev-kit-italia/pull/213) [`4cb77c2`](https://github.com/italia/dev-kit-italia/commit/4cb77c28e60eb24f51690a81515d6117d3167f68) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Move avatar and footer docs to mdx and align to new structure

- [#204](https://github.com/italia/dev-kit-italia/pull/204) [`532c6d2`](https://github.com/italia/dev-kit-italia/commit/532c6d24169ae9a01673c7d760ccfdb1b58c9a07) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fix some a11y issues, update docs and framework examples

### Patch Changes

- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`d7e298e`](https://github.com/italia/dev-kit-italia/commit/d7e298e8382243a8103dbd687e8bc794a25553b5), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2)]:
  - @italia/globals@1.0.0-alpha.3
  - @italia/icon@1.0.0-alpha.3
  - @italia/i18n@1.0.0-alpha.3

### `button`

### Minor Changes

- [#134](https://github.com/italia/dev-kit-italia/pull/134) [`7b3fd82`](https://github.com/italia/dev-kit-italia/commit/7b3fd821de6675e5f96acd0956e3560ae3d863c8) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added collapse component

### Patch Changes

- [#197](https://github.com/italia/dev-kit-italia/pull/197) [`d0312a7`](https://github.com/italia/dev-kit-italia/commit/d0312a7af33f7fa0bca62e3500a1f2babb760775) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed it-button disabled interaction.

- [#203](https://github.com/italia/dev-kit-italia/pull/203) [`aa2bae9`](https://github.com/italia/dev-kit-italia/commit/aa2bae9f2687f31efbff1d94fb5edafa87882761) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Updated it-button docs

- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2)]:
  - @italia/globals@1.0.0-alpha.3

### `checkbox`

### Minor Changes

- [#127](https://github.com/italia/dev-kit-italia/pull/127) [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added checkbox component

### Patch Changes

- [#222](https://github.com/italia/dev-kit-italia/pull/222) [`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed form elements validation

- [#211](https://github.com/italia/dev-kit-italia/pull/211) [`8ddff07`](https://github.com/italia/dev-kit-italia/commit/8ddff0754342cd7314c6ba7d65909437473a890b) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fix aria-invalid attribute value

- [#206](https://github.com/italia/dev-kit-italia/pull/206) [`21b8a9d`](https://github.com/italia/dev-kit-italia/commit/21b8a9d02dc62c3d25925c9bd6e5697abffd0b39) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Refactor docs for it-input, it-checkbox, it-video

- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2)]:
  - @italia/globals@1.0.0-alpha.3
  - @italia/i18n@1.0.0-alpha.3

### `chip`

### Minor Changes

- [#205](https://github.com/italia/dev-kit-italia/pull/205) [`8ea45a9`](https://github.com/italia/dev-kit-italia/commit/8ea45a9a2c9195b6e73bd7d612405654c6355567) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Update docs and fix FOUC styles

### Patch Changes

- [#197](https://github.com/italia/dev-kit-italia/pull/197) [`d0312a7`](https://github.com/italia/dev-kit-italia/commit/d0312a7af33f7fa0bca62e3500a1f2babb760775) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed it-button disabled interaction.

- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`d0312a7`](https://github.com/italia/dev-kit-italia/commit/d0312a7af33f7fa0bca62e3500a1f2babb760775), [`d7e298e`](https://github.com/italia/dev-kit-italia/commit/d7e298e8382243a8103dbd687e8bc794a25553b5), [`4cb77c2`](https://github.com/italia/dev-kit-italia/commit/4cb77c28e60eb24f51690a81515d6117d3167f68), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`aa2bae9`](https://github.com/italia/dev-kit-italia/commit/aa2bae9f2687f31efbff1d94fb5edafa87882761), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2), [`7b3fd82`](https://github.com/italia/dev-kit-italia/commit/7b3fd821de6675e5f96acd0956e3560ae3d863c8), [`532c6d2`](https://github.com/italia/dev-kit-italia/commit/532c6d24169ae9a01673c7d760ccfdb1b58c9a07)]:
  - @italia/globals@1.0.0-alpha.3
  - @italia/button@1.0.0-alpha.3
  - @italia/icon@1.0.0-alpha.3
  - @italia/avatar@1.0.0-alpha.3

### `collapse`

### Minor Changes

- [#134](https://github.com/italia/dev-kit-italia/pull/134) [`7b3fd82`](https://github.com/italia/dev-kit-italia/commit/7b3fd821de6675e5f96acd0956e3560ae3d863c8) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added collapse component

### Patch Changes

- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2)]:
  - @italia/globals@1.0.0-alpha.3

### `dev-kit-italia`

### Minor Changes

- [#141](https://github.com/italia/dev-kit-italia/pull/141) [`198638c`](https://github.com/italia/dev-kit-italia/commit/198638c16916b7b7706d2c691b5cdc3d64ce17bb) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-skiplinks component

- [#153](https://github.com/italia/dev-kit-italia/pull/153) [`c37bb79`](https://github.com/italia/dev-kit-italia/commit/c37bb79cd11faf8e3fc4b78f7d3a9da02a65605b) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added Affix documentation

- [#213](https://github.com/italia/dev-kit-italia/pull/213) [`4cb77c2`](https://github.com/italia/dev-kit-italia/commit/4cb77c28e60eb24f51690a81515d6117d3167f68) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Move avatar and footer docs to mdx and align to new structure

- [#127](https://github.com/italia/dev-kit-italia/pull/127) [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added checkbox component

- [#149](https://github.com/italia/dev-kit-italia/pull/149) [`7d17473`](https://github.com/italia/dev-kit-italia/commit/7d17473a5f48e25054bca57707f4ef834e31cfd4) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added docs for Badge

- [#134](https://github.com/italia/dev-kit-italia/pull/134) [`7b3fd82`](https://github.com/italia/dev-kit-italia/commit/7b3fd821de6675e5f96acd0956e3560ae3d863c8) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added collapse component

### Patch Changes

- [#222](https://github.com/italia/dev-kit-italia/pull/222) [`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed form elements validation

- [#201](https://github.com/italia/dev-kit-italia/pull/201) [`147f9ba`](https://github.com/italia/dev-kit-italia/commit/147f9ba893a5a29e923bee42f46eaab4838861d4) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - fix: fouc styles for it-video

- [#197](https://github.com/italia/dev-kit-italia/pull/197) [`d0312a7`](https://github.com/italia/dev-kit-italia/commit/d0312a7af33f7fa0bca62e3500a1f2babb760775) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed it-button disabled interaction.

- [#131](https://github.com/italia/dev-kit-italia/pull/131) [`a2649a8`](https://github.com/italia/dev-kit-italia/commit/a2649a8879464a65539a15ed077671dc9873a119) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Aggiunta documentazione sull'obiettivo del progetto

- Updated dependencies [[`198638c`](https://github.com/italia/dev-kit-italia/commit/198638c16916b7b7706d2c691b5cdc3d64ce17bb), [`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`147f9ba`](https://github.com/italia/dev-kit-italia/commit/147f9ba893a5a29e923bee42f46eaab4838861d4), [`8ddff07`](https://github.com/italia/dev-kit-italia/commit/8ddff0754342cd7314c6ba7d65909437473a890b), [`d0312a7`](https://github.com/italia/dev-kit-italia/commit/d0312a7af33f7fa0bca62e3500a1f2babb760775), [`8ea45a9`](https://github.com/italia/dev-kit-italia/commit/8ea45a9a2c9195b6e73bd7d612405654c6355567), [`21b8a9d`](https://github.com/italia/dev-kit-italia/commit/21b8a9d02dc62c3d25925c9bd6e5697abffd0b39), [`5e541a4`](https://github.com/italia/dev-kit-italia/commit/5e541a42b580b9c9d6086ff65e0aed42929ab7d4), [`d7e298e`](https://github.com/italia/dev-kit-italia/commit/d7e298e8382243a8103dbd687e8bc794a25553b5), [`31f51f5`](https://github.com/italia/dev-kit-italia/commit/31f51f5c748672de5f05d45643fe418aa730feef), [`4cb77c2`](https://github.com/italia/dev-kit-italia/commit/4cb77c28e60eb24f51690a81515d6117d3167f68), [`d59a424`](https://github.com/italia/dev-kit-italia/commit/d59a4240606ab8ac3983e71ad0ba829a0fc74fd0), [`2300214`](https://github.com/italia/dev-kit-italia/commit/2300214a46761099e6672f85fbe8bbb1acaae4e9), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`aa2bae9`](https://github.com/italia/dev-kit-italia/commit/aa2bae9f2687f31efbff1d94fb5edafa87882761), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2), [`7b3fd82`](https://github.com/italia/dev-kit-italia/commit/7b3fd821de6675e5f96acd0956e3560ae3d863c8), [`d162cca`](https://github.com/italia/dev-kit-italia/commit/d162cca4553bcc3d770d94438eb96be4c1b04166), [`532c6d2`](https://github.com/italia/dev-kit-italia/commit/532c6d24169ae9a01673c7d760ccfdb1b58c9a07)]:
  - @italia/skiplinks@1.0.0-alpha.3
  - @italia/checkbox@1.0.0-alpha.3
  - @italia/input@1.0.0-alpha.3
  - @italia/radio@1.0.0-alpha.3
  - @italia/video@1.0.0-alpha.3
  - @italia/dropdown@1.0.0-alpha.3
  - @italia/button@1.0.0-alpha.3
  - @italia/chip@1.0.0-alpha.3
  - @italia/icon@1.0.0-alpha.3
  - @italia/avatar@1.0.0-alpha.3
  - @italia/section@1.0.0-alpha.3
  - @italia/accordion@1.0.0-alpha.3
  - @italia/collapse@1.0.0-alpha.3
  - @italia/popover@1.0.0-alpha.3
  - @italia/i18n@1.0.0-alpha.3
  - @italia/sticky@1.0.0-alpha.3

### `dropdown`

### Minor Changes

- [#214](https://github.com/italia/dev-kit-italia/pull/214) [`31f51f5`](https://github.com/italia/dev-kit-italia/commit/31f51f5c748672de5f05d45643fe418aa730feef) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed dropdown animation and other icon issues, updated docs structure

### Patch Changes

- [#197](https://github.com/italia/dev-kit-italia/pull/197) [`d0312a7`](https://github.com/italia/dev-kit-italia/commit/d0312a7af33f7fa0bca62e3500a1f2babb760775) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed it-button disabled interaction.

- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`d0312a7`](https://github.com/italia/dev-kit-italia/commit/d0312a7af33f7fa0bca62e3500a1f2babb760775), [`d7e298e`](https://github.com/italia/dev-kit-italia/commit/d7e298e8382243a8103dbd687e8bc794a25553b5), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`aa2bae9`](https://github.com/italia/dev-kit-italia/commit/aa2bae9f2687f31efbff1d94fb5edafa87882761), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2), [`7b3fd82`](https://github.com/italia/dev-kit-italia/commit/7b3fd821de6675e5f96acd0956e3560ae3d863c8)]:
  - @italia/globals@1.0.0-alpha.3
  - @italia/button@1.0.0-alpha.3
  - @italia/icon@1.0.0-alpha.3
  - @italia/popover@1.0.0-alpha.3

### `globals`

### Minor Changes

- [#231](https://github.com/italia/dev-kit-italia/pull/231) [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e) Thanks [@pnicolli](https://github.com/pnicolli)! - Added global variable with current kit version number

- [#127](https://github.com/italia/dev-kit-italia/pull/127) [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added checkbox component

### Patch Changes

- [#222](https://github.com/italia/dev-kit-italia/pull/222) [`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed form elements validation

- [#172](https://github.com/italia/dev-kit-italia/pull/172) [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - fix: docs for input and number-input

- Updated dependencies []:
  - @italia/i18n@1.0.0-alpha.3

### `icon`

### Minor Changes

- [#207](https://github.com/italia/dev-kit-italia/pull/207) [`d7e298e`](https://github.com/italia/dev-kit-italia/commit/d7e298e8382243a8103dbd687e8bc794a25553b5) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Update docs and color variants

### Patch Changes

- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2)]:
  - @italia/globals@1.0.0-alpha.3

### `input`

### Minor Changes

- [#202](https://github.com/italia/dev-kit-italia/pull/202) [`5e541a4`](https://github.com/italia/dev-kit-italia/commit/5e541a42b580b9c9d6086ff65e0aed42929ab7d4) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fix examples for form, and styles for number validation with error

- [#177](https://github.com/italia/dev-kit-italia/pull/177) [`2300214`](https://github.com/italia/dev-kit-italia/commit/2300214a46761099e6672f85fbe8bbb1acaae4e9) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Handled input type="date" and added docs

- [#127](https://github.com/italia/dev-kit-italia/pull/127) [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added checkbox component

### Patch Changes

- [#222](https://github.com/italia/dev-kit-italia/pull/222) [`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed form elements validation

- [#211](https://github.com/italia/dev-kit-italia/pull/211) [`8ddff07`](https://github.com/italia/dev-kit-italia/commit/8ddff0754342cd7314c6ba7d65909437473a890b) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fix aria-invalid attribute value

- [#206](https://github.com/italia/dev-kit-italia/pull/206) [`21b8a9d`](https://github.com/italia/dev-kit-italia/commit/21b8a9d02dc62c3d25925c9bd6e5697abffd0b39) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Refactor docs for it-input, it-checkbox, it-video

- [#172](https://github.com/italia/dev-kit-italia/pull/172) [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - fix: docs for input and number-input

- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`d7e298e`](https://github.com/italia/dev-kit-italia/commit/d7e298e8382243a8103dbd687e8bc794a25553b5), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2)]:
  - @italia/globals@1.0.0-alpha.3
  - @italia/icon@1.0.0-alpha.3
  - @italia/i18n@1.0.0-alpha.3

### `popover`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`d0312a7`](https://github.com/italia/dev-kit-italia/commit/d0312a7af33f7fa0bca62e3500a1f2babb760775), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`aa2bae9`](https://github.com/italia/dev-kit-italia/commit/aa2bae9f2687f31efbff1d94fb5edafa87882761), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2), [`7b3fd82`](https://github.com/italia/dev-kit-italia/commit/7b3fd821de6675e5f96acd0956e3560ae3d863c8)]:
  - @italia/globals@1.0.0-alpha.3
  - @italia/button@1.0.0-alpha.3

### `radio`

### Patch Changes

- [#222](https://github.com/italia/dev-kit-italia/pull/222) [`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed form elements validation

- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2)]:
  - @italia/globals@1.0.0-alpha.3

### `section`

### Minor Changes

- [#170](https://github.com/italia/dev-kit-italia/pull/170) [`d59a424`](https://github.com/italia/dev-kit-italia/commit/d59a4240606ab8ac3983e71ad0ba829a0fc74fd0) Thanks [@zetareticoli](https://github.com/zetareticoli)! - Updated docs and props

### Patch Changes

- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2)]:
  - @italia/globals@1.0.0-alpha.3

### `skiplinks`

### Minor Changes

- [#141](https://github.com/italia/dev-kit-italia/pull/141) [`198638c`](https://github.com/italia/dev-kit-italia/commit/198638c16916b7b7706d2c691b5cdc3d64ce17bb) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-skiplinks component

### Patch Changes

- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2)]:
  - @italia/globals@1.0.0-alpha.3

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2)]:
  - @italia/globals@1.0.0-alpha.3

### `video`

### Minor Changes

- [#127](https://github.com/italia/dev-kit-italia/pull/127) [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added checkbox component

### Patch Changes

- [#201](https://github.com/italia/dev-kit-italia/pull/201) [`147f9ba`](https://github.com/italia/dev-kit-italia/commit/147f9ba893a5a29e923bee42f46eaab4838861d4) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - fix: fouc styles for it-video

- [#206](https://github.com/italia/dev-kit-italia/pull/206) [`21b8a9d`](https://github.com/italia/dev-kit-italia/commit/21b8a9d02dc62c3d25925c9bd6e5697abffd0b39) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Refactor docs for it-input, it-checkbox, it-video

- [#199](https://github.com/italia/dev-kit-italia/pull/199) [`d162cca`](https://github.com/italia/dev-kit-italia/commit/d162cca4553bcc3d770d94438eb96be4c1b04166) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Moved attr "label" for input and checkbox in dedicated slot

- Updated dependencies [[`a4a9ba0`](https://github.com/italia/dev-kit-italia/commit/a4a9ba03667e46dcabf104ec4ef24f76c5f5e10c), [`8ddff07`](https://github.com/italia/dev-kit-italia/commit/8ddff0754342cd7314c6ba7d65909437473a890b), [`dd0a212`](https://github.com/italia/dev-kit-italia/commit/dd0a212d90c8babe430838845962d03d61aea59e), [`d0312a7`](https://github.com/italia/dev-kit-italia/commit/d0312a7af33f7fa0bca62e3500a1f2babb760775), [`21b8a9d`](https://github.com/italia/dev-kit-italia/commit/21b8a9d02dc62c3d25925c9bd6e5697abffd0b39), [`d7e298e`](https://github.com/italia/dev-kit-italia/commit/d7e298e8382243a8103dbd687e8bc794a25553b5), [`1c9b7b4`](https://github.com/italia/dev-kit-italia/commit/1c9b7b484ca631a2f72a3eb5179997a0852f6539), [`aa2bae9`](https://github.com/italia/dev-kit-italia/commit/aa2bae9f2687f31efbff1d94fb5edafa87882761), [`f0503f1`](https://github.com/italia/dev-kit-italia/commit/f0503f19d34ea15e1953d5ff35c345719fe0d6d2), [`7b3fd82`](https://github.com/italia/dev-kit-italia/commit/7b3fd821de6675e5f96acd0956e3560ae3d863c8)]:
  - @italia/checkbox@1.0.0-alpha.3
  - @italia/globals@1.0.0-alpha.3
  - @italia/button@1.0.0-alpha.3
  - @italia/icon@1.0.0-alpha.3
  - @italia/i18n@1.0.0-alpha.3

## 1.0.0-alpha.19

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/button@1.0.0-alpha.19
  - @italia/collapse@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19

### `alert`

### Minor Changes

- [#456](https://github.com/italia/dev-kit-italia/pull/456) [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add alert component (`it-alert`)
  - New light-DOM enhancer for Bootstrap Italia's `.alert` markup: auto-sets `role="alert"` and maps the `variant` attribute to the correct `alert-{variant}` class.
  - Sensible default behavior: fade + remove on `.btn-close` click, via a cancelable `it-alert-close` event and a public `close()` method — call `event.preventDefault()` to intercept the close (e.g. async confirmation) and `close()` later.
  - Stories/MDX updated to wrap alert examples in `<it-alert variant>` and document the auto role/variant mapping and its accessibility implications.
  - Focus on close: shifts to an adjacent alert's close button when one exists; otherwise falls back to a `tabindex`-bearing ancestor, and now further falls back to the nearest focusable element anywhere in the document — the common case in practice, since most usages don't add that ancestor. Previously focus was silently lost to `<body>` in that case.

### Patch Changes

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `autocomplete`

### Patch Changes

- [#452](https://github.com/italia/dev-kit-italia/pull/452) [`96498b1`](https://github.com/italia/dev-kit-italia/commit/96498b1918e1cd9a905e1388d8fd40e1d6d8c625) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Addressed screen reader findings from issue #43
  - The assistive hint is now `aria-hidden="true"`, so it is announced once as the input's description (via `aria-describedby`) instead of being read a second time as a standalone element when navigating by element.
  - The `role="status"` live region is now reset to empty after an option is selected, when the query drops below `minLength`, and when the listbox is dismissed (Escape/Tab/click-outside), so a stale "N results available" message is no longer reachable after the field is no longer searching.

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19

### `avatar`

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

### `back`

### Minor Changes

- [#456](https://github.com/italia/dev-kit-italia/pull/456) [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add back component (`it-back`)
  - New light-DOM enhancer providing a default `history.back()` on click of `.go-back`, via a cancelable `it-back-navigate` event — call `event.preventDefault()` to run custom navigation logic instead (e.g. integrating with a framework router).
  - Framework examples (vanilla, react, vue, svelte, angular) updated to demonstrate router-integrated back navigation.

### Patch Changes

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `bottom-nav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/sticky@1.0.0-alpha.19

### `breadcrumbs`

### Patch Changes

- [`5e0ecfc`](https://github.com/italia/dev-kit-italia/commit/5e0ecfc622bdafa22e471a5d7198d90a544260db) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed breadcrumbs items role

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `callout`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/collapse@1.0.0-alpha.19

### `card`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `carousel`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/card@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19

### `checkbox`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19

### `chip`

### Minor Changes

- [#456](https://github.com/italia/dev-kit-italia/pull/456) [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832) Thanks [@deodorhunter](https://github.com/deodorhunter)! - `it-chip` now removes itself by default when its dismiss button is clicked, via a cancelable `it-chip-close` event and a new public `close()` method — call `event.preventDefault()` to intercept the removal (e.g. async confirmation) and `close()` later.

  Focus on close: shifts to an adjacent chip's dismiss button, but only if that neighbor is also `dismissable` — a plain label or link chip sitting next to it is no longer treated as an equivalent "next item to remove". Falls back to a `tabindex`-bearing ancestor, and now further to the nearest focusable element anywhere in the document when no such ancestor exists (the common case in practice) — previously focus was silently lost to `<body>` in that case.

### Patch Changes

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832), [`7f3551f`](https://github.com/italia/dev-kit-italia/commit/7f3551f6f2e015f0a7f4b252cdbc3859a8226903)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/avatar@1.0.0-alpha.19
  - @italia/button@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `dev-kit-italia`

### Minor Changes

- [#456](https://github.com/italia/dev-kit-italia/pull/456) [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add alert component (`it-alert`)
  - New light-DOM enhancer for Bootstrap Italia's `.alert` markup: auto-sets `role="alert"` and maps the `variant` attribute to the correct `alert-{variant}` class.
  - Sensible default behavior: fade + remove on `.btn-close` click, via a cancelable `it-alert-close` event and a public `close()` method — call `event.preventDefault()` to intercept the close (e.g. async confirmation) and `close()` later.
  - Stories/MDX updated to wrap alert examples in `<it-alert variant>` and document the auto role/variant mapping and its accessibility implications.
  - Focus on close: shifts to an adjacent alert's close button when one exists; otherwise falls back to a `tabindex`-bearing ancestor, and now further falls back to the nearest focusable element anywhere in the document — the common case in practice, since most usages don't add that ancestor. Previously focus was silently lost to `<body>` in that case.

- [#456](https://github.com/italia/dev-kit-italia/pull/456) [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add back component (`it-back`)
  - New light-DOM enhancer providing a default `history.back()` on click of `.go-back`, via a cancelable `it-back-navigate` event — call `event.preventDefault()` to run custom navigation logic instead (e.g. integrating with a framework router).
  - Framework examples (vanilla, react, vue, svelte, angular) updated to demonstrate router-integrated back navigation.

- [#456](https://github.com/italia/dev-kit-italia/pull/456) [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add forward component (`it-forward`)
  - New light-DOM enhancer providing a default smooth-scroll on link click, via a cancelable `it-forward-navigate` event — call `event.preventDefault()` to run custom navigation logic instead.
  - Added an interactive "custom logic" canvas to the stories/MDX.

- [#456](https://github.com/italia/dev-kit-italia/pull/456) [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832) Thanks [@deodorhunter](https://github.com/deodorhunter)! - `it-chip` now removes itself by default when its dismiss button is clicked, via a cancelable `it-chip-close` event and a new public `close()` method — call `event.preventDefault()` to intercept the removal (e.g. async confirmation) and `close()` later.

  Focus on close: shifts to an adjacent chip's dismiss button, but only if that neighbor is also `dismissable` — a plain label or link chip sitting next to it is no longer treated as an equivalent "next item to remove". Falls back to a `tabindex`-bearing ancestor, and now further to the nearest focusable element anywhere in the document when no such ancestor exists (the common case in practice) — previously focus was silently lost to `<body>` in that case.

- [#456](https://github.com/italia/dev-kit-italia/pull/456) [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832) Thanks [@deodorhunter](https://github.com/deodorhunter)! - `it-modal-open` and `it-modal-close` are now cancelable: calling `event.preventDefault()` stops the modal from opening/closing, so consumers can intercept the action and resume it later via `show()`/`hide()`. `toggle()` now delegates to `show()`/`hide()` so it respects the same cancellation.

- [#456](https://github.com/italia/dev-kit-italia/pull/456) [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832) Thanks [@deodorhunter](https://github.com/deodorhunter)! - `it-notification` now fires `it-notification-show` and `it-notification-close` custom events (not cancelable — show/close are always caller-initiated, so there was no real use case for blocking them). `it-notification-close` covers the close button, the auto-dismiss timeout and any programmatic `hide()` call.

  Also fixed: dismissing a notification while focus is on its own close button no longer silently drops focus to `<body>`. Focus is restored to whatever was focused right before `show()` was called (typically the button that triggered it — there is no author-provided trigger slot to target like `it-modal` has), falling back to a `tabindex`-bearing ancestor and then to the nearest focusable element in the document if that original element is gone.

- [#429](https://github.com/italia/dev-kit-italia/pull/429) [`97ad0e3`](https://github.com/italia/dev-kit-italia/commit/97ad0e3c888380d61ad3ad0680c875b65c4fa848) Thanks [@pnicolli](https://github.com/pnicolli)! - Renamed full.css to styles-for-migration.css

- [#462](https://github.com/italia/dev-kit-italia/pull/462) [`1a8774e`](https://github.com/italia/dev-kit-italia/commit/1a8774eecc7eae5ef97ceb4cc93b0da273a68610) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added SSR documentation and a Next.js example app: how to avoid crashes and reach HTML-first hydration in Next.js, SvelteKit and other SSR frameworks (#360)

- [#429](https://github.com/italia/dev-kit-italia/pull/429) [`97ad0e3`](https://github.com/italia/dev-kit-italia/commit/97ad0e3c888380d61ad3ad0680c875b65c4fa848) Thanks [@pnicolli](https://github.com/pnicolli)! - Added docs for migrating from bootstrap-italia

- [#456](https://github.com/italia/dev-kit-italia/pull/456) [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add `commit(detail)` method to `it-transfer`, applying a previously cancelled `it-transfer` event (move to target, move back to source, or reset) without re-dispatching it — enables async confirmation patterns (API calls, user prompts) after `event.preventDefault()`, with no bypass flag needed.

### Patch Changes

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832), [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832), [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832), [`aa77369`](https://github.com/italia/dev-kit-italia/commit/aa773695e73e24c05fe27db62a99b971f7fd3490), [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832), [`f9dd0a8`](https://github.com/italia/dev-kit-italia/commit/f9dd0a88f6ead92614b27a65bcbfc77553ab06c7), [`976ade9`](https://github.com/italia/dev-kit-italia/commit/976ade9c2cce7b54f97abf4f3e24129be7f626be), [`96498b1`](https://github.com/italia/dev-kit-italia/commit/96498b1918e1cd9a905e1388d8fd40e1d6d8c625), [`7d41b05`](https://github.com/italia/dev-kit-italia/commit/7d41b05d8ccf93a6096e1927bf3d0b14d647ee81), [`231ec99`](https://github.com/italia/dev-kit-italia/commit/231ec99eb950292f5040793d419b49ae30943d1e), [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832), [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832), [`5e0ecfc`](https://github.com/italia/dev-kit-italia/commit/5e0ecfc622bdafa22e471a5d7198d90a544260db), [`7f3551f`](https://github.com/italia/dev-kit-italia/commit/7f3551f6f2e015f0a7f4b252cdbc3859a8226903), [`1229840`](https://github.com/italia/dev-kit-italia/commit/1229840fe4d205da7d4b114f87d95462f6dd8256), [`812509a`](https://github.com/italia/dev-kit-italia/commit/812509a74574e01ff14b1c51232228381bfe6530), [`b2a220e`](https://github.com/italia/dev-kit-italia/commit/b2a220e413a514220a54b9bd9ff93887bba7c378), [`2cb911e`](https://github.com/italia/dev-kit-italia/commit/2cb911e970375e260010d5f1dd204eda5cab360a), [`7f3551f`](https://github.com/italia/dev-kit-italia/commit/7f3551f6f2e015f0a7f4b252cdbc3859a8226903), [`a413a25`](https://github.com/italia/dev-kit-italia/commit/a413a25137a6f483c171187e678748bb6c4c741a), [`7b23069`](https://github.com/italia/dev-kit-italia/commit/7b230696944bd32070dbadcb94e039ba4b4b9f19), [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832), [`10102b4`](https://github.com/italia/dev-kit-italia/commit/10102b4bd2a7fc90b0957858a54613898b309acb), [`46dab26`](https://github.com/italia/dev-kit-italia/commit/46dab266b9a210d0a5680d231bced9f9945c5a13), [`10102b4`](https://github.com/italia/dev-kit-italia/commit/10102b4bd2a7fc90b0957858a54613898b309acb)]:
  - @italia/alert@1.0.0-alpha.19
  - @italia/back@1.0.0-alpha.19
  - @italia/forward@1.0.0-alpha.19
  - @italia/notification@1.0.0-alpha.19
  - @italia/chip@1.0.0-alpha.19
  - @italia/toolbar@1.0.0-alpha.19
  - @italia/hero@1.0.0-alpha.19
  - @italia/autocomplete@1.0.0-alpha.19
  - @italia/thumbnav@1.0.0-alpha.19
  - @italia/header@1.0.0-alpha.19
  - @italia/modal@1.0.0-alpha.19
  - @italia/breadcrumbs@1.0.0-alpha.19
  - @italia/tooltip@1.0.0-alpha.19
  - @italia/timeline@1.0.0-alpha.19
  - @italia/dropdown@1.0.0-alpha.19
  - @italia/megamenu@1.0.0-alpha.19
  - @italia/stepper@1.0.0-alpha.19
  - @italia/avatar@1.0.0-alpha.19
  - @italia/upload@1.0.0-alpha.19
  - @italia/transfer@1.0.0-alpha.19
  - @italia/navscroll@1.0.0-alpha.19
  - @italia/accordion@1.0.0-alpha.19
  - @italia/back-to-top@1.0.0-alpha.19
  - @italia/bottom-nav@1.0.0-alpha.19
  - @italia/button@1.0.0-alpha.19
  - @italia/callout@1.0.0-alpha.19
  - @italia/card@1.0.0-alpha.19
  - @italia/carousel@1.0.0-alpha.19
  - @italia/checkbox@1.0.0-alpha.19
  - @italia/collapse@1.0.0-alpha.19
  - @italia/dimmer@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19
  - @italia/input@1.0.0-alpha.19
  - @italia/pagination@1.0.0-alpha.19
  - @italia/popover@1.0.0-alpha.19
  - @italia/progress@1.0.0-alpha.19
  - @italia/radio@1.0.0-alpha.19
  - @italia/rating@1.0.0-alpha.19
  - @italia/section@1.0.0-alpha.19
  - @italia/select@1.0.0-alpha.19
  - @italia/skiplinks@1.0.0-alpha.19
  - @italia/sticky@1.0.0-alpha.19
  - @italia/tabs@1.0.0-alpha.19
  - @italia/toggle@1.0.0-alpha.19
  - @italia/video@1.0.0-alpha.19

### `dimmer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/button@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19

### `dropdown`

### Patch Changes

- [#453](https://github.com/italia/dev-kit-italia/pull/453) [`b2a220e`](https://github.com/italia/dev-kit-italia/commit/b2a220e413a514220a54b9bd9ff93887bba7c378) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed megamenu styles, focus and a11y axe tools

- [#463](https://github.com/italia/dev-kit-italia/pull/463) [`7b23069`](https://github.com/italia/dev-kit-italia/commit/7b230696944bd32070dbadcb94e039ba4b4b9f19) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fixed dropdown not closing on a second click of its trigger when nested inside another component's shadow DOM (e.g. `it-toolbar-item`'s toolbar dropdown)

- [#447](https://github.com/italia/dev-kit-italia/pull/447) [`46dab26`](https://github.com/italia/dev-kit-italia/commit/46dab266b9a210d0a5680d231bced9f9945c5a13) Thanks [@pnicolli](https://github.com/pnicolli)! - Improved dropdown documentation

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/button@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19
  - @italia/popover@1.0.0-alpha.19

### `forward`

### Minor Changes

- [#456](https://github.com/italia/dev-kit-italia/pull/456) [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add forward component (`it-forward`)
  - New light-DOM enhancer providing a default smooth-scroll on link click, via a cancelable `it-forward-navigate` event — call `event.preventDefault()` to run custom navigation logic instead.
  - Added an interactive "custom logic" canvas to the stories/MDX.

### Patch Changes

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `globals`

### Minor Changes

- [#456](https://github.com/italia/dev-kit-italia/pull/456) [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add shared `dispatchCancelable`, `focusableFallbackAncestor` and `nearestFocusableInDocument` utilities. `dispatchCancelable` dispatches a cancelable custom event and only runs the provided default action if `preventDefault()` was not called — this is now the shared convention behind the cancelable events in `it-alert`, `it-back`, `it-forward`, `it-chip`, `it-modal` and `it-transfer`. `it-tabs` and `it-upload` were migrated internally to use it, with no behavior change. `focusableFallbackAncestor` is also used by `it-notification` to restore focus on dismiss (see its own changeset) even though `it-notification` does not use `dispatchCancelable` itself — its show/close are always caller-initiated, so there was no real case for making them cancelable.

  `nearestFocusableInDocument` is a new true last-resort fallback used by `it-alert`, `it-chip` and `it-notification`: when a self-removing/self-hiding component has neither an adjacent same-type element nor a `tabindex`-bearing ancestor to target, it now searches the whole document for the nearest focusable element instead of silently losing focus to `<body>` — the common real-world case, since most usages don't add that ancestor.

### Patch Changes

- Updated dependencies []:
  - @italia/i18n@1.0.0-alpha.19

### `header`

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

### `hero`

### Patch Changes

- [#444](https://github.com/italia/dev-kit-italia/pull/444) [`976ade9`](https://github.com/italia/dev-kit-italia/commit/976ade9c2cce7b54f97abf4f3e24129be7f626be) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed a11y for aria-labelledby attribute

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19

### `megamenu`

### Patch Changes

- [#453](https://github.com/italia/dev-kit-italia/pull/453) [`b2a220e`](https://github.com/italia/dev-kit-italia/commit/b2a220e413a514220a54b9bd9ff93887bba7c378) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed megamenu styles, focus and a11y axe tools

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832), [`b2a220e`](https://github.com/italia/dev-kit-italia/commit/b2a220e413a514220a54b9bd9ff93887bba7c378), [`7b23069`](https://github.com/italia/dev-kit-italia/commit/7b230696944bd32070dbadcb94e039ba4b4b9f19), [`46dab26`](https://github.com/italia/dev-kit-italia/commit/46dab266b9a210d0a5680d231bced9f9945c5a13)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/dropdown@1.0.0-alpha.19
  - @italia/button@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19

### `modal`

### Minor Changes

- [#456](https://github.com/italia/dev-kit-italia/pull/456) [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832) Thanks [@deodorhunter](https://github.com/deodorhunter)! - `it-modal-open` and `it-modal-close` are now cancelable: calling `event.preventDefault()` stops the modal from opening/closing, so consumers can intercept the action and resume it later via `show()`/`hide()`. `toggle()` now delegates to `show()`/`hide()` so it respects the same cancellation.

### Patch Changes

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/button@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19

### `navscroll`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832), [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/modal@1.0.0-alpha.19
  - @italia/button@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19

### `notification`

### Minor Changes

- [#456](https://github.com/italia/dev-kit-italia/pull/456) [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832) Thanks [@deodorhunter](https://github.com/deodorhunter)! - `it-notification` now fires `it-notification-show` and `it-notification-close` custom events (not cancelable — show/close are always caller-initiated, so there was no real use case for blocking them). `it-notification-close` covers the close button, the auto-dismiss timeout and any programmatic `hide()` call.

  Also fixed: dismissing a notification while focus is on its own close button no longer silently drops focus to `<body>`. Focus is restored to whatever was focused right before `show()` was called (typically the button that triggered it — there is no author-provided trigger slot to target like `it-modal` has), falling back to a `tabindex`-bearing ancestor and then to the nearest focusable element in the document if that original element is gone.

### Patch Changes

- [#457](https://github.com/italia/dev-kit-italia/pull/457) [`aa77369`](https://github.com/italia/dev-kit-italia/commit/aa773695e73e24c05fe27db62a99b971f7fd3490) Thanks [@pnicolli](https://github.com/pnicolli)! - Set default notification z-index

- [`10102b4`](https://github.com/italia/dev-kit-italia/commit/10102b4bd2a7fc90b0957858a54613898b309acb) Thanks [@pnicolli](https://github.com/pnicolli)! - - Fixed notification announcements on NVDA and Jaws
  - Improved announcements on several screen readers
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19

### `pagination`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `popover`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/button@1.0.0-alpha.19

### `progress`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `radio`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `rating`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19
  - @italia/radio@1.0.0-alpha.19

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `stepper`

### Patch Changes

- [`2cb911e`](https://github.com/italia/dev-kit-italia/commit/2cb911e970375e260010d5f1dd204eda5cab360a) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed focus on save button and dark mode styles when js is disabled

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/button@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `tabs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19

### `thumbnav`

### Minor Changes

- [#450](https://github.com/italia/dev-kit-italia/pull/450) [`7d41b05`](https://github.com/italia/dev-kit-italia/commit/7d41b05d8ccf93a6096e1927bf3d0b14d647ee81) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add `active` prop to `it-thumbnav-item` and fix grid story layouts
  - `it-thumbnav-item` now accepts an `active` boolean attribute/property to indicate the current item. The previous pattern of adding `.active` to the slotted anchor still works for backward compatibility.
  - Fixed broken Storybook layout for the fixed-grid and auto-grid stories caused by `#storybook-root { width: fit-content }` — the three grid stories now use the `w-100` page layout so flex-basis percentages and fixed widths have a real container to reference.

### Patch Changes

- [`10102b4`](https://github.com/italia/dev-kit-italia/commit/10102b4bd2a7fc90b0957858a54613898b309acb) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed a11y false positives with element roles to clean up test results

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `timeline`

### Patch Changes

- [#451](https://github.com/italia/dev-kit-italia/pull/451) [`1229840`](https://github.com/italia/dev-kit-italia/commit/1229840fe4d205da7d4b114f87d95462f6dd8256) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fix multiple a11y issues in timeline (closes #71):
  - Classic timeline examples: set `heading-level="h4"` on `it-card` inside `it-timeline-element heading-level="h3"` to restore correct heading hierarchy across all framework examples and Storybook docs
  - Docs: fix accessibility callout that incorrectly referenced `it-breadcrumbs` instead of `it-timeline`
  - Point-list: remove the extra `<div class="timeline-point">` wrapper from shadow DOM — the host element (`role="listitem"`) is now the flex row itself, removing a spurious div between the `ol`/`ul` and row content
  - Point-list: add `role="list"` to the rendered `ol`/`ul` to preserve Safari list semantics after `list-style: none` (same fix as bottom-nav #428); replace the no-op `ol::marker` hack
  - Classic timeline pin badge: pill border-radius and monospace font
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `toggle`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/checkbox@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19

### `toolbar`

### Patch Changes

- [#455](https://github.com/italia/dev-kit-italia/pull/455) [`f9dd0a8`](https://github.com/italia/dev-kit-italia/commit/f9dd0a88f6ead92614b27a65bcbfc77553ab06c7) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - fix a11y of toolbar role and listitem role

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19

### `tooltip`

### Patch Changes

- [#464](https://github.com/italia/dev-kit-italia/pull/464) [`7f3551f`](https://github.com/italia/dev-kit-italia/commit/7f3551f6f2e015f0a7f4b252cdbc3859a8226903) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fix `it-tooltip` host to use `display: inline-flex` instead of the browser default inline box, so it stays vertically aligned with sibling elements when used as a flex item (e.g. wrapping an `it-avatar` in a row of avatars).

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/button@1.0.0-alpha.19

### `transfer`

### Minor Changes

- [#456](https://github.com/italia/dev-kit-italia/pull/456) [`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Add `commit(detail)` method to `it-transfer`, applying a previously cancelled `it-transfer` event (move to target, move back to source, or reset) without re-dispatching it — enables async confirmation patterns (API calls, user prompts) after `event.preventDefault()`, with no bypass flag needed.

### Patch Changes

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19

### `upload`

### Minor Changes

- [#449](https://github.com/italia/dev-kit-italia/pull/449) [`a413a25`](https://github.com/italia/dev-kit-italia/commit/a413a25137a6f483c171187e678748bb6c4c741a) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Rework markup and styles following https://scottaohara.github.io/a11y_styled_form_controls/src/file-upload/ instead of copying BSI approach

### Patch Changes

- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832), [`7f3551f`](https://github.com/italia/dev-kit-italia/commit/7f3551f6f2e015f0a7f4b252cdbc3859a8226903)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/avatar@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19
  - @italia/progress@1.0.0-alpha.19

### `video`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`b672540`](https://github.com/italia/dev-kit-italia/commit/b6725406bdc4faf9d0642150b409295751d15832)]:
  - @italia/globals@1.0.0-alpha.19
  - @italia/button@1.0.0-alpha.19
  - @italia/checkbox@1.0.0-alpha.19
  - @italia/i18n@1.0.0-alpha.19
  - @italia/icon@1.0.0-alpha.19

## 1.0.0-alpha.18

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.18
  - @italia/collapse@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18
  - @italia/i18n@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18

### `avatar`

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

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18

### `bottom-nav`

### Minor Changes

- [#428](https://github.com/italia/dev-kit-italia/pull/428) [`7b28fbb`](https://github.com/italia/dev-kit-italia/commit/7b28fbb179cc20f7bb7cfbdb00a547807087891b) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Remove custom styling for li elements in nav

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18
  - @italia/sticky@1.0.0-alpha.18

### `breadcrumbs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18

### `callout`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18

### `card`

### Minor Changes

- [#443](https://github.com/italia/dev-kit-italia/pull/443) [`2e97096`](https://github.com/italia/dev-kit-italia/commit/2e970961ebe5f2bfac050b445b81e88cdee75487) Thanks [@pnicolli](https://github.com/pnicolli)! - Added `heading-size` property to the card component

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18

### `carousel`

### Minor Changes

- [#423](https://github.com/italia/dev-kit-italia/pull/423) [`855df3c`](https://github.com/italia/dev-kit-italia/commit/855df3c81a5c9037d1b706ae123ecafb3eb5b3a3) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Update carousel Storybook, examples, resolved styling issues, fix unique landmarks violations

### Patch Changes

- Updated dependencies [[`2e97096`](https://github.com/italia/dev-kit-italia/commit/2e970961ebe5f2bfac050b445b81e88cdee75487)]:
  - @italia/card@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18
  - @italia/i18n@1.0.0-alpha.18

### `checkbox`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18
  - @italia/i18n@1.0.0-alpha.18

### `chip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`5cde271`](https://github.com/italia/dev-kit-italia/commit/5cde2712aad88ac8a16c69266e9c7f8826d11cf3)]:
  - @italia/avatar@1.0.0-alpha.18
  - @italia/button@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18

### `dev-kit-italia`

### Minor Changes

- [#423](https://github.com/italia/dev-kit-italia/pull/423) [`855df3c`](https://github.com/italia/dev-kit-italia/commit/855df3c81a5c9037d1b706ae123ecafb3eb5b3a3) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Update carousel Storybook, examples, resolved styling issues, fix unique landmarks violations

- [#370](https://github.com/italia/dev-kit-italia/pull/370) [`b6142ed`](https://github.com/italia/dev-kit-italia/commit/b6142ed9ec3fc22daca2810346aab846c04f1287) Thanks [@pnicolli](https://github.com/pnicolli)! - Added `it-stepper` component

### Patch Changes

- Updated dependencies [[`23073ff`](https://github.com/italia/dev-kit-italia/commit/23073ff55d4f1606e723bdd42db7c64bc4c8a141), [`5cde271`](https://github.com/italia/dev-kit-italia/commit/5cde2712aad88ac8a16c69266e9c7f8826d11cf3), [`855df3c`](https://github.com/italia/dev-kit-italia/commit/855df3c81a5c9037d1b706ae123ecafb3eb5b3a3), [`2e97096`](https://github.com/italia/dev-kit-italia/commit/2e970961ebe5f2bfac050b445b81e88cdee75487), [`7c794fd`](https://github.com/italia/dev-kit-italia/commit/7c794fde49f70c8a42e63fa8d1123f14b4d52f21), [`b6142ed`](https://github.com/italia/dev-kit-italia/commit/b6142ed9ec3fc22daca2810346aab846c04f1287), [`7b28fbb`](https://github.com/italia/dev-kit-italia/commit/7b28fbb179cc20f7bb7cfbdb00a547807087891b), [`4279133`](https://github.com/italia/dev-kit-italia/commit/42791332cab4e9fbe0bbae5dec23507f23b84354), [`51d3b5b`](https://github.com/italia/dev-kit-italia/commit/51d3b5b91fa6b39d227282c952e503696b0131ef)]:
  - @italia/upload@1.0.0-alpha.18
  - @italia/avatar@1.0.0-alpha.18
  - @italia/dropdown@1.0.0-alpha.18
  - @italia/popover@1.0.0-alpha.18
  - @italia/carousel@1.0.0-alpha.18
  - @italia/card@1.0.0-alpha.18
  - @italia/dimmer@1.0.0-alpha.18
  - @italia/stepper@1.0.0-alpha.18
  - @italia/bottom-nav@1.0.0-alpha.18
  - @italia/select@1.0.0-alpha.18
  - @italia/section@1.0.0-alpha.18
  - @italia/chip@1.0.0-alpha.18
  - @italia/header@1.0.0-alpha.18
  - @italia/megamenu@1.0.0-alpha.18
  - @italia/accordion@1.0.0-alpha.18
  - @italia/autocomplete@1.0.0-alpha.18
  - @italia/back-to-top@1.0.0-alpha.18
  - @italia/breadcrumbs@1.0.0-alpha.18
  - @italia/button@1.0.0-alpha.18
  - @italia/callout@1.0.0-alpha.18
  - @italia/checkbox@1.0.0-alpha.18
  - @italia/collapse@1.0.0-alpha.18
  - @italia/hero@1.0.0-alpha.18
  - @italia/i18n@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18
  - @italia/input@1.0.0-alpha.18
  - @italia/modal@1.0.0-alpha.18
  - @italia/navscroll@1.0.0-alpha.18
  - @italia/notification@1.0.0-alpha.18
  - @italia/pagination@1.0.0-alpha.18
  - @italia/progress@1.0.0-alpha.18
  - @italia/radio@1.0.0-alpha.18
  - @italia/rating@1.0.0-alpha.18
  - @italia/skiplinks@1.0.0-alpha.18
  - @italia/sticky@1.0.0-alpha.18
  - @italia/tabs@1.0.0-alpha.18
  - @italia/timeline@1.0.0-alpha.18
  - @italia/toggle@1.0.0-alpha.18
  - @italia/thumbnav@1.0.0-alpha.18
  - @italia/toolbar@1.0.0-alpha.18
  - @italia/tooltip@1.0.0-alpha.18
  - @italia/transfer@1.0.0-alpha.18
  - @italia/video@1.0.0-alpha.18

### `dimmer`

### Patch Changes

- [#438](https://github.com/italia/dev-kit-italia/pull/438) [`7c794fd`](https://github.com/italia/dev-kit-italia/commit/7c794fde49f70c8a42e63fa8d1123f14b4d52f21) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fixed browser-specific quirks with the accessibility trees

- Updated dependencies []:
  - @italia/button@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18

### `dropdown`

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

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-alpha.18

### `header`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`5cde271`](https://github.com/italia/dev-kit-italia/commit/5cde2712aad88ac8a16c69266e9c7f8826d11cf3)]:
  - @italia/dropdown@1.0.0-alpha.18
  - @italia/button@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18
  - @italia/modal@1.0.0-alpha.18

### `hero`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18
  - @italia/i18n@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18

### `megamenu`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`5cde271`](https://github.com/italia/dev-kit-italia/commit/5cde2712aad88ac8a16c69266e9c7f8826d11cf3)]:
  - @italia/dropdown@1.0.0-alpha.18
  - @italia/button@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18

### `modal`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18

### `navscroll`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18
  - @italia/modal@1.0.0-alpha.18

### `notification`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18
  - @italia/i18n@1.0.0-alpha.18

### `pagination`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18

### `popover`

### Minor Changes

- [#437](https://github.com/italia/dev-kit-italia/pull/437) [`5cde271`](https://github.com/italia/dev-kit-italia/commit/5cde2712aad88ac8a16c69266e9c7f8826d11cf3) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Fix avatar rendering differences vs Bootstrap Italia (#431):
  - Presence/status dots now use the per-size dot offset/size, so they sit correctly on the circle edge instead of too far inward.
  - The "+N" group balloon no longer shows the dropdown expand caret, keeping the number centred. Adds a `hide-expand-icon` property to `it-dropdown`.
  - The avatar "+N" dropdown menu now centres its arrow on the trigger. Adds an opt-in `center-arrow` property to `it-dropdown` / `it-popover` (standard dropdowns keep the existing fixed notch position).

### Patch Changes

- Updated dependencies []:
  - @italia/button@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18

### `progress`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18

### `radio`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18

### `rating`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18
  - @italia/i18n@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18
  - @italia/radio@1.0.0-alpha.18

### `section`

### Patch Changes

- [#425](https://github.com/italia/dev-kit-italia/pull/425) [`51d3b5b`](https://github.com/italia/dev-kit-italia/commit/51d3b5b91fa6b39d227282c952e503696b0131ef) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - fix: position and z-index for containers in it-section

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18

### `select`

### Patch Changes

- [`4279133`](https://github.com/italia/dev-kit-italia/commit/42791332cab4e9fbe0bbae5dec23507f23b84354) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - fixed select lineheight, because in real form is height was different from input

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18
  - @italia/i18n@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18

### `stepper`

### Minor Changes

- [#370](https://github.com/italia/dev-kit-italia/pull/370) [`b6142ed`](https://github.com/italia/dev-kit-italia/commit/b6142ed9ec3fc22daca2810346aab846c04f1287) Thanks [@pnicolli](https://github.com/pnicolli)! - Added `it-stepper` component

### Patch Changes

- Updated dependencies []:
  - @italia/button@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18
  - @italia/i18n@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18

### `tabs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18
  - @italia/i18n@1.0.0-alpha.18

### `thumbnav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18

### `timeline`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18

### `toggle`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/checkbox@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18
  - @italia/i18n@1.0.0-alpha.18

### `toolbar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18

### `tooltip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18

### `transfer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.18
  - @italia/i18n@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18

### `upload`

### Minor Changes

- [#424](https://github.com/italia/dev-kit-italia/pull/424) [`23073ff`](https://github.com/italia/dev-kit-italia/commit/23073ff55d4f1606e723bdd42db7c64bc4c8a141) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Resolve a11y issues for it-upload-avatar and it-upload-drag-drop in form validation partecipation

### Patch Changes

- Updated dependencies [[`5cde271`](https://github.com/italia/dev-kit-italia/commit/5cde2712aad88ac8a16c69266e9c7f8826d11cf3)]:
  - @italia/avatar@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18
  - @italia/i18n@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18
  - @italia/progress@1.0.0-alpha.18

### `video`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.18
  - @italia/checkbox@1.0.0-alpha.18
  - @italia/globals@1.0.0-alpha.18
  - @italia/i18n@1.0.0-alpha.18
  - @italia/icon@1.0.0-alpha.18

## 1.0.0-alpha.17

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.17
  - @italia/collapse@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17
  - @italia/i18n@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17

### `avatar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17
  - @italia/i18n@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17

### `bottom-nav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17
  - @italia/sticky@1.0.0-alpha.17

### `breadcrumbs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17

### `callout`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17

### `card`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17

### `carousel`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/card@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17
  - @italia/i18n@1.0.0-alpha.17

### `checkbox`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17
  - @italia/i18n@1.0.0-alpha.17

### `chip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-alpha.17
  - @italia/button@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17

### `dev-kit-italia`

### Minor Changes

- [`be1fa1d`](https://github.com/italia/dev-kit-italia/commit/be1fa1d984353281e83c202293a351ac482fccb6) Thanks [@pnicolli](https://github.com/pnicolli)! - Upgraded bootstrap-italia to version 3.0.0-beta.1

### Patch Changes

- Updated dependencies []:
  - @italia/accordion@1.0.0-alpha.17
  - @italia/autocomplete@1.0.0-alpha.17
  - @italia/avatar@1.0.0-alpha.17
  - @italia/back-to-top@1.0.0-alpha.17
  - @italia/bottom-nav@1.0.0-alpha.17
  - @italia/breadcrumbs@1.0.0-alpha.17
  - @italia/button@1.0.0-alpha.17
  - @italia/callout@1.0.0-alpha.17
  - @italia/card@1.0.0-alpha.17
  - @italia/carousel@1.0.0-alpha.17
  - @italia/checkbox@1.0.0-alpha.17
  - @italia/chip@1.0.0-alpha.17
  - @italia/collapse@1.0.0-alpha.17
  - @italia/dimmer@1.0.0-alpha.17
  - @italia/dropdown@1.0.0-alpha.17
  - @italia/header@1.0.0-alpha.17
  - @italia/hero@1.0.0-alpha.17
  - @italia/i18n@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17
  - @italia/input@1.0.0-alpha.17
  - @italia/megamenu@1.0.0-alpha.17
  - @italia/modal@1.0.0-alpha.17
  - @italia/navscroll@1.0.0-alpha.17
  - @italia/notification@1.0.0-alpha.17
  - @italia/pagination@1.0.0-alpha.17
  - @italia/popover@1.0.0-alpha.17
  - @italia/progress@1.0.0-alpha.17
  - @italia/radio@1.0.0-alpha.17
  - @italia/rating@1.0.0-alpha.17
  - @italia/section@1.0.0-alpha.17
  - @italia/select@1.0.0-alpha.17
  - @italia/skiplinks@1.0.0-alpha.17
  - @italia/sticky@1.0.0-alpha.17
  - @italia/tabs@1.0.0-alpha.17
  - @italia/timeline@1.0.0-alpha.17
  - @italia/toggle@1.0.0-alpha.17
  - @italia/thumbnav@1.0.0-alpha.17
  - @italia/toolbar@1.0.0-alpha.17
  - @italia/tooltip@1.0.0-alpha.17
  - @italia/transfer@1.0.0-alpha.17
  - @italia/upload@1.0.0-alpha.17
  - @italia/video@1.0.0-alpha.17

### `dimmer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17

### `dropdown`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17
  - @italia/popover@1.0.0-alpha.17

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-alpha.17

### `header`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.17
  - @italia/dropdown@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17
  - @italia/modal@1.0.0-alpha.17

### `hero`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17
  - @italia/i18n@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17

### `megamenu`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.17
  - @italia/dropdown@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17

### `modal`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17

### `navscroll`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17
  - @italia/modal@1.0.0-alpha.17

### `notification`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17
  - @italia/i18n@1.0.0-alpha.17

### `pagination`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17

### `popover`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17

### `progress`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17

### `radio`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17

### `rating`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17
  - @italia/i18n@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17
  - @italia/radio@1.0.0-alpha.17

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17
  - @italia/i18n@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17

### `tabs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17
  - @italia/i18n@1.0.0-alpha.17

### `thumbnav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17

### `timeline`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17

### `toggle`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/checkbox@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17
  - @italia/i18n@1.0.0-alpha.17

### `toolbar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17

### `tooltip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17

### `transfer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.17
  - @italia/i18n@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17

### `upload`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17
  - @italia/i18n@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17
  - @italia/progress@1.0.0-alpha.17

### `video`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.17
  - @italia/checkbox@1.0.0-alpha.17
  - @italia/globals@1.0.0-alpha.17
  - @italia/i18n@1.0.0-alpha.17
  - @italia/icon@1.0.0-alpha.17

## 1.0.0-alpha.16

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.16
  - @italia/collapse@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16
  - @italia/i18n@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16

### `avatar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16
  - @italia/i18n@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16

### `bottom-nav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16
  - @italia/sticky@1.0.0-alpha.16

### `breadcrumbs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16

### `callout`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16

### `card`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16

### `carousel`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/card@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16
  - @italia/i18n@1.0.0-alpha.16

### `checkbox`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16
  - @italia/i18n@1.0.0-alpha.16

### `chip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-alpha.16
  - @italia/button@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16

### `dev-kit-italia`

### Minor Changes

- [`22f9430`](https://github.com/italia/dev-kit-italia/commit/22f94308513ed418b1e988f56227fd740f266428) Thanks [@pnicolli](https://github.com/pnicolli)! - Added `w-33` and `w-66` classes. Added responsive variants for the `w-\*` classes.

### Patch Changes

- Updated dependencies []:
  - @italia/accordion@1.0.0-alpha.16
  - @italia/autocomplete@1.0.0-alpha.16
  - @italia/avatar@1.0.0-alpha.16
  - @italia/back-to-top@1.0.0-alpha.16
  - @italia/bottom-nav@1.0.0-alpha.16
  - @italia/breadcrumbs@1.0.0-alpha.16
  - @italia/button@1.0.0-alpha.16
  - @italia/callout@1.0.0-alpha.16
  - @italia/card@1.0.0-alpha.16
  - @italia/carousel@1.0.0-alpha.16
  - @italia/checkbox@1.0.0-alpha.16
  - @italia/chip@1.0.0-alpha.16
  - @italia/collapse@1.0.0-alpha.16
  - @italia/dimmer@1.0.0-alpha.16
  - @italia/dropdown@1.0.0-alpha.16
  - @italia/header@1.0.0-alpha.16
  - @italia/hero@1.0.0-alpha.16
  - @italia/i18n@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16
  - @italia/input@1.0.0-alpha.16
  - @italia/megamenu@1.0.0-alpha.16
  - @italia/modal@1.0.0-alpha.16
  - @italia/navscroll@1.0.0-alpha.16
  - @italia/notification@1.0.0-alpha.16
  - @italia/pagination@1.0.0-alpha.16
  - @italia/popover@1.0.0-alpha.16
  - @italia/progress@1.0.0-alpha.16
  - @italia/radio@1.0.0-alpha.16
  - @italia/rating@1.0.0-alpha.16
  - @italia/section@1.0.0-alpha.16
  - @italia/select@1.0.0-alpha.16
  - @italia/skiplinks@1.0.0-alpha.16
  - @italia/sticky@1.0.0-alpha.16
  - @italia/tabs@1.0.0-alpha.16
  - @italia/timeline@1.0.0-alpha.16
  - @italia/toggle@1.0.0-alpha.16
  - @italia/thumbnav@1.0.0-alpha.16
  - @italia/toolbar@1.0.0-alpha.16
  - @italia/tooltip@1.0.0-alpha.16
  - @italia/transfer@1.0.0-alpha.16
  - @italia/upload@1.0.0-alpha.16
  - @italia/video@1.0.0-alpha.16

### `dimmer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16

### `dropdown`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16
  - @italia/popover@1.0.0-alpha.16

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-alpha.16

### `header`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.16
  - @italia/dropdown@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16
  - @italia/modal@1.0.0-alpha.16

### `hero`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16
  - @italia/i18n@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16

### `megamenu`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.16
  - @italia/dropdown@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16

### `modal`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16

### `navscroll`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16
  - @italia/modal@1.0.0-alpha.16

### `notification`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16
  - @italia/i18n@1.0.0-alpha.16

### `pagination`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16

### `popover`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16

### `progress`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16

### `radio`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16

### `rating`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16
  - @italia/i18n@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16
  - @italia/radio@1.0.0-alpha.16

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16
  - @italia/i18n@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16

### `tabs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16
  - @italia/i18n@1.0.0-alpha.16

### `thumbnav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16

### `timeline`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16

### `toggle`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/checkbox@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16
  - @italia/i18n@1.0.0-alpha.16

### `toolbar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16

### `tooltip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16

### `transfer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.16
  - @italia/i18n@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16

### `upload`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16
  - @italia/i18n@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16
  - @italia/progress@1.0.0-alpha.16

### `video`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.16
  - @italia/checkbox@1.0.0-alpha.16
  - @italia/globals@1.0.0-alpha.16
  - @italia/i18n@1.0.0-alpha.16
  - @italia/icon@1.0.0-alpha.16

## 1.0.0-alpha.15

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.15
  - @italia/collapse@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15

### `autocomplete`

### Patch Changes

- [`5a955c2`](https://github.com/italia/dev-kit-italia/commit/5a955c285a2a25d79e40d3058d6b45be6c44c82d) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - enable attribute it-aria-controls on it-autocomplete component

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15
  - @italia/i18n@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15

### `avatar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15
  - @italia/i18n@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15

### `bottom-nav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15
  - @italia/sticky@1.0.0-alpha.15

### `breadcrumbs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15

### `callout`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15

### `card`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15

### `carousel`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/card@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15
  - @italia/i18n@1.0.0-alpha.15

### `checkbox`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15
  - @italia/i18n@1.0.0-alpha.15

### `chip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-alpha.15
  - @italia/button@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15

### `dev-kit-italia`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`5a955c2`](https://github.com/italia/dev-kit-italia/commit/5a955c285a2a25d79e40d3058d6b45be6c44c82d)]:
  - @italia/autocomplete@1.0.0-alpha.15
  - @italia/accordion@1.0.0-alpha.15
  - @italia/avatar@1.0.0-alpha.15
  - @italia/back-to-top@1.0.0-alpha.15
  - @italia/bottom-nav@1.0.0-alpha.15
  - @italia/breadcrumbs@1.0.0-alpha.15
  - @italia/button@1.0.0-alpha.15
  - @italia/callout@1.0.0-alpha.15
  - @italia/card@1.0.0-alpha.15
  - @italia/carousel@1.0.0-alpha.15
  - @italia/checkbox@1.0.0-alpha.15
  - @italia/chip@1.0.0-alpha.15
  - @italia/collapse@1.0.0-alpha.15
  - @italia/dimmer@1.0.0-alpha.15
  - @italia/dropdown@1.0.0-alpha.15
  - @italia/header@1.0.0-alpha.15
  - @italia/hero@1.0.0-alpha.15
  - @italia/i18n@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15
  - @italia/input@1.0.0-alpha.15
  - @italia/megamenu@1.0.0-alpha.15
  - @italia/modal@1.0.0-alpha.15
  - @italia/navscroll@1.0.0-alpha.15
  - @italia/notification@1.0.0-alpha.15
  - @italia/pagination@1.0.0-alpha.15
  - @italia/popover@1.0.0-alpha.15
  - @italia/progress@1.0.0-alpha.15
  - @italia/radio@1.0.0-alpha.15
  - @italia/rating@1.0.0-alpha.15
  - @italia/section@1.0.0-alpha.15
  - @italia/select@1.0.0-alpha.15
  - @italia/skiplinks@1.0.0-alpha.15
  - @italia/sticky@1.0.0-alpha.15
  - @italia/tabs@1.0.0-alpha.15
  - @italia/timeline@1.0.0-alpha.15
  - @italia/toggle@1.0.0-alpha.15
  - @italia/thumbnav@1.0.0-alpha.15
  - @italia/toolbar@1.0.0-alpha.15
  - @italia/tooltip@1.0.0-alpha.15
  - @italia/transfer@1.0.0-alpha.15
  - @italia/upload@1.0.0-alpha.15
  - @italia/video@1.0.0-alpha.15

### `dimmer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15

### `dropdown`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15
  - @italia/popover@1.0.0-alpha.15

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-alpha.15

### `header`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.15
  - @italia/dropdown@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15
  - @italia/modal@1.0.0-alpha.15

### `hero`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15
  - @italia/i18n@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15

### `megamenu`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.15
  - @italia/dropdown@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15

### `modal`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15

### `navscroll`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15
  - @italia/modal@1.0.0-alpha.15

### `notification`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15
  - @italia/i18n@1.0.0-alpha.15

### `pagination`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15

### `popover`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15

### `progress`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15

### `radio`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15

### `rating`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15
  - @italia/i18n@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15
  - @italia/radio@1.0.0-alpha.15

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15
  - @italia/i18n@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15

### `tabs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15
  - @italia/i18n@1.0.0-alpha.15

### `thumbnav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15

### `timeline`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15

### `toggle`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/checkbox@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15
  - @italia/i18n@1.0.0-alpha.15

### `toolbar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15

### `tooltip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15

### `transfer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.15
  - @italia/i18n@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15

### `upload`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15
  - @italia/i18n@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15
  - @italia/progress@1.0.0-alpha.15

### `video`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.15
  - @italia/checkbox@1.0.0-alpha.15
  - @italia/globals@1.0.0-alpha.15
  - @italia/i18n@1.0.0-alpha.15
  - @italia/icon@1.0.0-alpha.15

## 1.0.0-alpha.14

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.14
  - @italia/collapse@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14
  - @italia/i18n@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14

### `avatar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14
  - @italia/i18n@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14

### `bottom-nav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14
  - @italia/sticky@1.0.0-alpha.14

### `breadcrumbs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14

### `callout`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14

### `card`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14

### `carousel`

### Patch Changes

- [`49ecd58`](https://github.com/italia/dev-kit-italia/commit/49ecd5851d03ba0f02ab054488d5e651be28e80f) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - fix it-carousel-slide width in single image variant

- Updated dependencies []:
  - @italia/card@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14
  - @italia/i18n@1.0.0-alpha.14

### `checkbox`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14
  - @italia/i18n@1.0.0-alpha.14

### `chip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-alpha.14
  - @italia/button@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14

### `dev-kit-italia`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`49ecd58`](https://github.com/italia/dev-kit-italia/commit/49ecd5851d03ba0f02ab054488d5e651be28e80f)]:
  - @italia/carousel@1.0.0-alpha.14
  - @italia/accordion@1.0.0-alpha.14
  - @italia/autocomplete@1.0.0-alpha.14
  - @italia/avatar@1.0.0-alpha.14
  - @italia/back-to-top@1.0.0-alpha.14
  - @italia/bottom-nav@1.0.0-alpha.14
  - @italia/breadcrumbs@1.0.0-alpha.14
  - @italia/button@1.0.0-alpha.14
  - @italia/callout@1.0.0-alpha.14
  - @italia/card@1.0.0-alpha.14
  - @italia/checkbox@1.0.0-alpha.14
  - @italia/chip@1.0.0-alpha.14
  - @italia/collapse@1.0.0-alpha.14
  - @italia/dimmer@1.0.0-alpha.14
  - @italia/dropdown@1.0.0-alpha.14
  - @italia/header@1.0.0-alpha.14
  - @italia/hero@1.0.0-alpha.14
  - @italia/i18n@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14
  - @italia/input@1.0.0-alpha.14
  - @italia/megamenu@1.0.0-alpha.14
  - @italia/modal@1.0.0-alpha.14
  - @italia/navscroll@1.0.0-alpha.14
  - @italia/notification@1.0.0-alpha.14
  - @italia/pagination@1.0.0-alpha.14
  - @italia/popover@1.0.0-alpha.14
  - @italia/progress@1.0.0-alpha.14
  - @italia/radio@1.0.0-alpha.14
  - @italia/rating@1.0.0-alpha.14
  - @italia/section@1.0.0-alpha.14
  - @italia/select@1.0.0-alpha.14
  - @italia/skiplinks@1.0.0-alpha.14
  - @italia/sticky@1.0.0-alpha.14
  - @italia/tabs@1.0.0-alpha.14
  - @italia/timeline@1.0.0-alpha.14
  - @italia/toggle@1.0.0-alpha.14
  - @italia/thumbnav@1.0.0-alpha.14
  - @italia/toolbar@1.0.0-alpha.14
  - @italia/tooltip@1.0.0-alpha.14
  - @italia/transfer@1.0.0-alpha.14
  - @italia/upload@1.0.0-alpha.14
  - @italia/video@1.0.0-alpha.14

### `dimmer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14

### `dropdown`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14
  - @italia/popover@1.0.0-alpha.14

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-alpha.14

### `header`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.14
  - @italia/dropdown@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14
  - @italia/modal@1.0.0-alpha.14

### `hero`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14
  - @italia/i18n@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14

### `megamenu`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.14
  - @italia/dropdown@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14

### `modal`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14

### `navscroll`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14
  - @italia/modal@1.0.0-alpha.14

### `notification`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14
  - @italia/i18n@1.0.0-alpha.14

### `pagination`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14

### `popover`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14

### `progress`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14

### `radio`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14

### `rating`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14
  - @italia/i18n@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14
  - @italia/radio@1.0.0-alpha.14

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14
  - @italia/i18n@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14

### `tabs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14
  - @italia/i18n@1.0.0-alpha.14

### `thumbnav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14

### `timeline`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14

### `toggle`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/checkbox@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14
  - @italia/i18n@1.0.0-alpha.14

### `toolbar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14

### `tooltip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14

### `transfer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.14
  - @italia/i18n@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14

### `upload`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14
  - @italia/i18n@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14
  - @italia/progress@1.0.0-alpha.14

### `video`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.14
  - @italia/checkbox@1.0.0-alpha.14
  - @italia/globals@1.0.0-alpha.14
  - @italia/i18n@1.0.0-alpha.14
  - @italia/icon@1.0.0-alpha.14

## 1.0.0-alpha.13

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.13
  - @italia/collapse@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13
  - @italia/i18n@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13

### `avatar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13
  - @italia/i18n@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13

### `bottom-nav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13
  - @italia/sticky@1.0.0-alpha.13

### `breadcrumbs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13

### `callout`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13

### `card`

### Minor Changes

- [`a225c54`](https://github.com/italia/dev-kit-italia/commit/a225c54a737a3c31e489706e7aa4a9c7b5e1cce7) Thanks [@pnicolli](https://github.com/pnicolli)! - Added address line in location cards

### Patch Changes

- [`29c534c`](https://github.com/italia/dev-kit-italia/commit/29c534c4792a0bc3fd10d596b494e360713d2c25) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed variant 'location' to have border-top on footer

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13

### `carousel`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a225c54`](https://github.com/italia/dev-kit-italia/commit/a225c54a737a3c31e489706e7aa4a9c7b5e1cce7), [`29c534c`](https://github.com/italia/dev-kit-italia/commit/29c534c4792a0bc3fd10d596b494e360713d2c25)]:
  - @italia/card@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13
  - @italia/i18n@1.0.0-alpha.13

### `checkbox`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13
  - @italia/i18n@1.0.0-alpha.13

### `chip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-alpha.13
  - @italia/button@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13

### `dev-kit-italia`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a225c54`](https://github.com/italia/dev-kit-italia/commit/a225c54a737a3c31e489706e7aa4a9c7b5e1cce7), [`29c534c`](https://github.com/italia/dev-kit-italia/commit/29c534c4792a0bc3fd10d596b494e360713d2c25)]:
  - @italia/card@1.0.0-alpha.13
  - @italia/accordion@1.0.0-alpha.13
  - @italia/autocomplete@1.0.0-alpha.13
  - @italia/avatar@1.0.0-alpha.13
  - @italia/back-to-top@1.0.0-alpha.13
  - @italia/bottom-nav@1.0.0-alpha.13
  - @italia/breadcrumbs@1.0.0-alpha.13
  - @italia/button@1.0.0-alpha.13
  - @italia/callout@1.0.0-alpha.13
  - @italia/carousel@1.0.0-alpha.13
  - @italia/checkbox@1.0.0-alpha.13
  - @italia/chip@1.0.0-alpha.13
  - @italia/collapse@1.0.0-alpha.13
  - @italia/dimmer@1.0.0-alpha.13
  - @italia/dropdown@1.0.0-alpha.13
  - @italia/header@1.0.0-alpha.13
  - @italia/hero@1.0.0-alpha.13
  - @italia/i18n@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13
  - @italia/input@1.0.0-alpha.13
  - @italia/megamenu@1.0.0-alpha.13
  - @italia/modal@1.0.0-alpha.13
  - @italia/navscroll@1.0.0-alpha.13
  - @italia/notification@1.0.0-alpha.13
  - @italia/pagination@1.0.0-alpha.13
  - @italia/popover@1.0.0-alpha.13
  - @italia/progress@1.0.0-alpha.13
  - @italia/radio@1.0.0-alpha.13
  - @italia/rating@1.0.0-alpha.13
  - @italia/section@1.0.0-alpha.13
  - @italia/select@1.0.0-alpha.13
  - @italia/skiplinks@1.0.0-alpha.13
  - @italia/sticky@1.0.0-alpha.13
  - @italia/tabs@1.0.0-alpha.13
  - @italia/timeline@1.0.0-alpha.13
  - @italia/toggle@1.0.0-alpha.13
  - @italia/thumbnav@1.0.0-alpha.13
  - @italia/toolbar@1.0.0-alpha.13
  - @italia/tooltip@1.0.0-alpha.13
  - @italia/transfer@1.0.0-alpha.13
  - @italia/upload@1.0.0-alpha.13
  - @italia/video@1.0.0-alpha.13

### `dimmer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13

### `dropdown`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13
  - @italia/popover@1.0.0-alpha.13

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-alpha.13

### `header`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.13
  - @italia/dropdown@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13
  - @italia/modal@1.0.0-alpha.13

### `hero`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13
  - @italia/i18n@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13

### `megamenu`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.13
  - @italia/dropdown@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13

### `modal`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13

### `navscroll`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13
  - @italia/modal@1.0.0-alpha.13

### `notification`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13
  - @italia/i18n@1.0.0-alpha.13

### `pagination`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13

### `popover`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13

### `progress`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13

### `radio`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13

### `rating`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13
  - @italia/i18n@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13
  - @italia/radio@1.0.0-alpha.13

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13
  - @italia/i18n@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13

### `tabs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13
  - @italia/i18n@1.0.0-alpha.13

### `thumbnav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13

### `timeline`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13

### `toggle`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/checkbox@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13
  - @italia/i18n@1.0.0-alpha.13

### `toolbar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13

### `tooltip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13

### `transfer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.13
  - @italia/i18n@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13

### `upload`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13
  - @italia/i18n@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13
  - @italia/progress@1.0.0-alpha.13

### `video`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.13
  - @italia/checkbox@1.0.0-alpha.13
  - @italia/globals@1.0.0-alpha.13
  - @italia/i18n@1.0.0-alpha.13
  - @italia/icon@1.0.0-alpha.13

## 1.0.0-alpha.12

### `accordion`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/collapse@1.0.0-alpha.12
  - @italia/button@1.0.0-alpha.12
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12

### `autocomplete`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- [`1943e3c`](https://github.com/italia/dev-kit-italia/commit/1943e3c959f5abc15caa4595ccf57ad4ff50a135) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed a11y

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12
  - @italia/i18n@1.0.0-alpha.12

### `avatar`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12
  - @italia/i18n@1.0.0-alpha.12

### `back-to-top`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12

### `bottom-nav`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/sticky@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12

### `breadcrumbs`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12

### `button`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12

### `callout`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/collapse@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12

### `card`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- [`fe80563`](https://github.com/italia/dev-kit-italia/commit/fe8056309b71d74af3e9981429518850ff890f15) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - fix last paragraph margin bottom and footer margin

- [`2773adc`](https://github.com/italia/dev-kit-italia/commit/2773adc7e09b56e0bdfaf3be7ba866a83ab8b2b4) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added part="card" to customize card variables from outside

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12

### `carousel`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156), [`fe80563`](https://github.com/italia/dev-kit-italia/commit/fe8056309b71d74af3e9981429518850ff890f15), [`2773adc`](https://github.com/italia/dev-kit-italia/commit/2773adc7e09b56e0bdfaf3be7ba866a83ab8b2b4)]:
  - @italia/card@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12
  - @italia/i18n@1.0.0-alpha.12

### `checkbox`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12
  - @italia/i18n@1.0.0-alpha.12

### `chip`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/avatar@1.0.0-alpha.12
  - @italia/button@1.0.0-alpha.12
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12

### `collapse`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12

### `dev-kit-italia`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- [#259](https://github.com/italia/dev-kit-italia/pull/259) [`2560d5d`](https://github.com/italia/dev-kit-italia/commit/2560d5d79a348e93ae038388bdd239cb35c49efc) Thanks [@Fupete](https://github.com/Fupete)! - Added version number in the docs

- Updated dependencies [[`1943e3c`](https://github.com/italia/dev-kit-italia/commit/1943e3c959f5abc15caa4595ccf57ad4ff50a135), [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156), [`502aa3a`](https://github.com/italia/dev-kit-italia/commit/502aa3a7d760e6546153e64c6a23d96464a385db), [`fe80563`](https://github.com/italia/dev-kit-italia/commit/fe8056309b71d74af3e9981429518850ff890f15), [`2773adc`](https://github.com/italia/dev-kit-italia/commit/2773adc7e09b56e0bdfaf3be7ba866a83ab8b2b4)]:
  - @italia/autocomplete@1.0.0-alpha.12
  - @italia/notification@1.0.0-alpha.12
  - @italia/back-to-top@1.0.0-alpha.12
  - @italia/breadcrumbs@1.0.0-alpha.12
  - @italia/bottom-nav@1.0.0-alpha.12
  - @italia/pagination@1.0.0-alpha.12
  - @italia/accordion@1.0.0-alpha.12
  - @italia/navscroll@1.0.0-alpha.12
  - @italia/skiplinks@1.0.0-alpha.12
  - @italia/carousel@1.0.0-alpha.12
  - @italia/checkbox@1.0.0-alpha.12
  - @italia/collapse@1.0.0-alpha.12
  - @italia/dropdown@1.0.0-alpha.12
  - @italia/megamenu@1.0.0-alpha.12
  - @italia/progress@1.0.0-alpha.12
  - @italia/thumbnav@1.0.0-alpha.12
  - @italia/timeline@1.0.0-alpha.12
  - @italia/transfer@1.0.0-alpha.12
  - @italia/callout@1.0.0-alpha.12
  - @italia/popover@1.0.0-alpha.12
  - @italia/section@1.0.0-alpha.12
  - @italia/toolbar@1.0.0-alpha.12
  - @italia/tooltip@1.0.0-alpha.12
  - @italia/avatar@1.0.0-alpha.12
  - @italia/button@1.0.0-alpha.12
  - @italia/dimmer@1.0.0-alpha.12
  - @italia/header@1.0.0-alpha.12
  - @italia/rating@1.0.0-alpha.12
  - @italia/select@1.0.0-alpha.12
  - @italia/sticky@1.0.0-alpha.12
  - @italia/toggle@1.0.0-alpha.12
  - @italia/upload@1.0.0-alpha.12
  - @italia/input@1.0.0-alpha.12
  - @italia/modal@1.0.0-alpha.12
  - @italia/radio@1.0.0-alpha.12
  - @italia/video@1.0.0-alpha.12
  - @italia/card@1.0.0-alpha.12
  - @italia/chip@1.0.0-alpha.12
  - @italia/hero@1.0.0-alpha.12
  - @italia/icon@1.0.0-alpha.12
  - @italia/tabs@1.0.0-alpha.12
  - @italia/i18n@1.0.0-alpha.12

### `dimmer`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/button@1.0.0-alpha.12
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12

### `dropdown`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/popover@1.0.0-alpha.12
  - @italia/button@1.0.0-alpha.12
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-alpha.12

### `header`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/dropdown@1.0.0-alpha.12
  - @italia/button@1.0.0-alpha.12
  - @italia/modal@1.0.0-alpha.12
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12

### `hero`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12

### `icon`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12

### `input`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12
  - @italia/i18n@1.0.0-alpha.12

### `megamenu`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/dropdown@1.0.0-alpha.12
  - @italia/button@1.0.0-alpha.12
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12

### `modal`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/button@1.0.0-alpha.12
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12

### `navscroll`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/button@1.0.0-alpha.12
  - @italia/modal@1.0.0-alpha.12
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12

### `notification`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12
  - @italia/i18n@1.0.0-alpha.12

### `pagination`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12

### `popover`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/button@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12

### `progress`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12

### `radio`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12

### `rating`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/radio@1.0.0-alpha.12
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12
  - @italia/i18n@1.0.0-alpha.12

### `section`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12

### `select`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12
  - @italia/i18n@1.0.0-alpha.12

### `skiplinks`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- [`502aa3a`](https://github.com/italia/dev-kit-italia/commit/502aa3a7d760e6546153e64c6a23d96464a385db) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - fixed ul margin for skiplinks

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12

### `sticky`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12

### `tabs`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12
  - @italia/i18n@1.0.0-alpha.12

### `thumbnav`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12

### `timeline`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12

### `toggle`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/checkbox@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12
  - @italia/i18n@1.0.0-alpha.12

### `toolbar`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.12

### `tooltip`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/button@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12

### `transfer`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12
  - @italia/i18n@1.0.0-alpha.12

### `upload`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/progress@1.0.0-alpha.12
  - @italia/avatar@1.0.0-alpha.12
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12
  - @italia/i18n@1.0.0-alpha.12

### `video`

### Minor Changes

- [#346](https://github.com/italia/dev-kit-italia/pull/346) [`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156) Thanks [@pnicolli](https://github.com/pnicolli)! - Refactoring to migrate from old sass imports to new use/forward syntax. Removed several silenced warnings.

### Patch Changes

- Updated dependencies [[`ff9981d`](https://github.com/italia/dev-kit-italia/commit/ff9981d4ec7414bcb717c31d3c026c5fc20fa156)]:
  - @italia/checkbox@1.0.0-alpha.12
  - @italia/button@1.0.0-alpha.12
  - @italia/icon@1.0.0-alpha.12
  - @italia/globals@1.0.0-alpha.12
  - @italia/i18n@1.0.0-alpha.12

## 1.0.0-alpha.11

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.11
  - @italia/collapse@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11
  - @italia/i18n@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11

### `avatar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11
  - @italia/i18n@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11

### `bottom-nav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11
  - @italia/sticky@1.0.0-alpha.11

### `breadcrumbs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11

### `callout`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/collapse@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11

### `card`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11

### `carousel`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/card@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11
  - @italia/i18n@1.0.0-alpha.11

### `checkbox`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11
  - @italia/i18n@1.0.0-alpha.11

### `chip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-alpha.11
  - @italia/button@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11

### `dev-kit-italia`

### Patch Changes

- [`60c9cd3`](https://github.com/italia/dev-kit-italia/commit/60c9cd347cfc6ef61b5bfc30be15e9d44bca8d5b) Thanks [@pnicolli](https://github.com/pnicolli)! - Fixed full css generation after latest bootstrap-italia upgrade.

- Updated dependencies []:
  - @italia/accordion@1.0.0-alpha.11
  - @italia/autocomplete@1.0.0-alpha.11
  - @italia/avatar@1.0.0-alpha.11
  - @italia/back-to-top@1.0.0-alpha.11
  - @italia/bottom-nav@1.0.0-alpha.11
  - @italia/breadcrumbs@1.0.0-alpha.11
  - @italia/button@1.0.0-alpha.11
  - @italia/callout@1.0.0-alpha.11
  - @italia/card@1.0.0-alpha.11
  - @italia/carousel@1.0.0-alpha.11
  - @italia/checkbox@1.0.0-alpha.11
  - @italia/chip@1.0.0-alpha.11
  - @italia/collapse@1.0.0-alpha.11
  - @italia/dimmer@1.0.0-alpha.11
  - @italia/dropdown@1.0.0-alpha.11
  - @italia/header@1.0.0-alpha.11
  - @italia/hero@1.0.0-alpha.11
  - @italia/i18n@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11
  - @italia/input@1.0.0-alpha.11
  - @italia/megamenu@1.0.0-alpha.11
  - @italia/modal@1.0.0-alpha.11
  - @italia/navscroll@1.0.0-alpha.11
  - @italia/notification@1.0.0-alpha.11
  - @italia/pagination@1.0.0-alpha.11
  - @italia/popover@1.0.0-alpha.11
  - @italia/progress@1.0.0-alpha.11
  - @italia/radio@1.0.0-alpha.11
  - @italia/rating@1.0.0-alpha.11
  - @italia/section@1.0.0-alpha.11
  - @italia/select@1.0.0-alpha.11
  - @italia/skiplinks@1.0.0-alpha.11
  - @italia/sticky@1.0.0-alpha.11
  - @italia/tabs@1.0.0-alpha.11
  - @italia/timeline@1.0.0-alpha.11
  - @italia/toggle@1.0.0-alpha.11
  - @italia/thumbnav@1.0.0-alpha.11
  - @italia/toolbar@1.0.0-alpha.11
  - @italia/tooltip@1.0.0-alpha.11
  - @italia/transfer@1.0.0-alpha.11
  - @italia/upload@1.0.0-alpha.11
  - @italia/video@1.0.0-alpha.11

### `dimmer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11

### `dropdown`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11
  - @italia/popover@1.0.0-alpha.11

### `globals`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/i18n@1.0.0-alpha.11

### `header`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.11
  - @italia/dropdown@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11
  - @italia/modal@1.0.0-alpha.11

### `hero`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11
  - @italia/i18n@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11

### `megamenu`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.11
  - @italia/dropdown@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11

### `modal`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11

### `navscroll`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11
  - @italia/modal@1.0.0-alpha.11

### `notification`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11
  - @italia/i18n@1.0.0-alpha.11

### `pagination`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11

### `popover`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11

### `progress`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11

### `radio`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11

### `rating`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11
  - @italia/i18n@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11
  - @italia/radio@1.0.0-alpha.11

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11
  - @italia/i18n@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11

### `sticky`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11

### `tabs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11
  - @italia/i18n@1.0.0-alpha.11

### `thumbnav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11

### `timeline`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11

### `toggle`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/checkbox@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11
  - @italia/i18n@1.0.0-alpha.11

### `toolbar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11

### `tooltip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11

### `transfer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/globals@1.0.0-alpha.11
  - @italia/i18n@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11

### `upload`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/avatar@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11
  - @italia/i18n@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11
  - @italia/progress@1.0.0-alpha.11

### `video`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies []:
  - @italia/button@1.0.0-alpha.11
  - @italia/checkbox@1.0.0-alpha.11
  - @italia/globals@1.0.0-alpha.11
  - @italia/i18n@1.0.0-alpha.11
  - @italia/icon@1.0.0-alpha.11

## 1.0.0-alpha.10

### `accordion`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10
  - @italia/button@1.0.0-alpha.10
  - @italia/collapse@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10

### `autocomplete`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/i18n@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10

### `avatar`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/i18n@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10

### `back-to-top`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10

### `bottom-nav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/sticky@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10

### `breadcrumbs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10

### `button`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10

### `callout`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10
  - @italia/collapse@1.0.0-alpha.10

### `card`

### Patch Changes

- [#369](https://github.com/italia/dev-kit-italia/pull/369) [`381996d`](https://github.com/italia/dev-kit-italia/commit/381996d969682981ba0615641f7ac573be0a76c4) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added attribute it-class to it-card component to set additional custom classes on card. Updated hero docs"

- [`fe786d5`](https://github.com/italia/dev-kit-italia/commit/fe786d58fec7212d612baa0b251885dd5ce07fe0) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed examples, and added attribute 'actions-aria-label'

- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10

### `carousel`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b), [`381996d`](https://github.com/italia/dev-kit-italia/commit/381996d969682981ba0615641f7ac573be0a76c4), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a), [`fe786d5`](https://github.com/italia/dev-kit-italia/commit/fe786d58fec7212d612baa0b251885dd5ce07fe0)]:
  - @italia/i18n@1.0.0-alpha.10
  - @italia/card@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10

### `checkbox`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/i18n@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10

### `chip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10
  - @italia/avatar@1.0.0-alpha.10
  - @italia/button@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10

### `collapse`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10

### `dev-kit-italia`

### Patch Changes

- [#94](https://github.com/italia/dev-kit-italia/pull/94) [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added header component

- [#333](https://github.com/italia/dev-kit-italia/pull/333) [`fd4d575`](https://github.com/italia/dev-kit-italia/commit/fd4d5757a716a1d266328b4e53f5180154720321) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-toolbar component

- Updated dependencies [[`88c1ad8`](https://github.com/italia/dev-kit-italia/commit/88c1ad8b49db4cec7167ba762fb82b0bd86e93fa), [`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b), [`381996d`](https://github.com/italia/dev-kit-italia/commit/381996d969682981ba0615641f7ac573be0a76c4), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a), [`fd4d575`](https://github.com/italia/dev-kit-italia/commit/fd4d5757a716a1d266328b4e53f5180154720321), [`fe786d5`](https://github.com/italia/dev-kit-italia/commit/fe786d58fec7212d612baa0b251885dd5ce07fe0), [`88bdc22`](https://github.com/italia/dev-kit-italia/commit/88bdc22f0a1c2322bf5ebf3d1a7bfaa3fbc83f02)]:
  - @italia/hero@1.0.0-alpha.10
  - @italia/i18n@1.0.0-alpha.10
  - @italia/card@1.0.0-alpha.10
  - @italia/sticky@1.0.0-alpha.10
  - @italia/dropdown@1.0.0-alpha.10
  - @italia/megamenu@1.0.0-alpha.10
  - @italia/popover@1.0.0-alpha.10
  - @italia/header@1.0.0-alpha.10
  - @italia/modal@1.0.0-alpha.10
  - @italia/toolbar@1.0.0-alpha.10
  - @italia/accordion@1.0.0-alpha.10
  - @italia/autocomplete@1.0.0-alpha.10
  - @italia/avatar@1.0.0-alpha.10
  - @italia/back-to-top@1.0.0-alpha.10
  - @italia/bottom-nav@1.0.0-alpha.10
  - @italia/breadcrumbs@1.0.0-alpha.10
  - @italia/button@1.0.0-alpha.10
  - @italia/callout@1.0.0-alpha.10
  - @italia/carousel@1.0.0-alpha.10
  - @italia/checkbox@1.0.0-alpha.10
  - @italia/chip@1.0.0-alpha.10
  - @italia/collapse@1.0.0-alpha.10
  - @italia/dimmer@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10
  - @italia/input@1.0.0-alpha.10
  - @italia/navscroll@1.0.0-alpha.10
  - @italia/notification@1.0.0-alpha.10
  - @italia/pagination@1.0.0-alpha.10
  - @italia/progress@1.0.0-alpha.10
  - @italia/radio@1.0.0-alpha.10
  - @italia/rating@1.0.0-alpha.10
  - @italia/section@1.0.0-alpha.10
  - @italia/select@1.0.0-alpha.10
  - @italia/skiplinks@1.0.0-alpha.10
  - @italia/tabs@1.0.0-alpha.10
  - @italia/timeline@1.0.0-alpha.10
  - @italia/toggle@1.0.0-alpha.10
  - @italia/thumbnav@1.0.0-alpha.10
  - @italia/tooltip@1.0.0-alpha.10
  - @italia/transfer@1.0.0-alpha.10
  - @italia/upload@1.0.0-alpha.10
  - @italia/video@1.0.0-alpha.10

### `dimmer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10
  - @italia/button@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10

### `dropdown`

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

### `globals`

### Patch Changes

- [#94](https://github.com/italia/dev-kit-italia/pull/94) [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added header component

- Updated dependencies [[`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b)]:
  - @italia/i18n@1.0.0-alpha.10

### `header`

### Patch Changes

- [#94](https://github.com/italia/dev-kit-italia/pull/94) [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added header component

- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a), [`fd4d575`](https://github.com/italia/dev-kit-italia/commit/fd4d5757a716a1d266328b4e53f5180154720321)]:
  - @italia/dropdown@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10
  - @italia/modal@1.0.0-alpha.10
  - @italia/button@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10

### `hero`

### Patch Changes

- [`88c1ad8`](https://github.com/italia/dev-kit-italia/commit/88c1ad8b49db4cec7167ba762fb82b0bd86e93fa) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed section aria-label and examples markup

- [#369](https://github.com/italia/dev-kit-italia/pull/369) [`381996d`](https://github.com/italia/dev-kit-italia/commit/381996d969682981ba0615641f7ac573be0a76c4) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added attribute it-class to it-card component to set additional custom classes on card. Updated hero docs"

- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10

### `i18n`

### Patch Changes

- [#374](https://github.com/italia/dev-kit-italia/pull/374) [`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed window undefined

### `icon`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10

### `input`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/i18n@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10

### `megamenu`

### Patch Changes

- [#94](https://github.com/italia/dev-kit-italia/pull/94) [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added header component

- [`88bdc22`](https://github.com/italia/dev-kit-italia/commit/88bdc22f0a1c2322bf5ebf3d1a7bfaa3fbc83f02) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fix megamenu items width and fouc styles

- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a), [`fd4d575`](https://github.com/italia/dev-kit-italia/commit/fd4d5757a716a1d266328b4e53f5180154720321)]:
  - @italia/dropdown@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10
  - @italia/button@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10

### `modal`

### Patch Changes

- [#94](https://github.com/italia/dev-kit-italia/pull/94) [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added header component

- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10
  - @italia/button@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10

### `navscroll`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10
  - @italia/modal@1.0.0-alpha.10
  - @italia/button@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10

### `notification`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/i18n@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10

### `pagination`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10

### `popover`

### Patch Changes

- [#94](https://github.com/italia/dev-kit-italia/pull/94) [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added header component

- [#333](https://github.com/italia/dev-kit-italia/pull/333) [`fd4d575`](https://github.com/italia/dev-kit-italia/commit/fd4d5757a716a1d266328b4e53f5180154720321) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-toolbar component

- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10
  - @italia/button@1.0.0-alpha.10

### `progress`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10

### `radio`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10

### `rating`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/i18n@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10
  - @italia/radio@1.0.0-alpha.10

### `section`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10

### `select`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/i18n@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10

### `skiplinks`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10

### `sticky`

### Patch Changes

- [#94](https://github.com/italia/dev-kit-italia/pull/94) [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a) Thanks [@deodorhunter](https://github.com/deodorhunter)! - fixed sticky to prevent flapping on scroll

- [#94](https://github.com/italia/dev-kit-italia/pull/94) [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added header component

- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10

### `tabs`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/i18n@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10

### `thumbnav`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10

### `timeline`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10

### `toggle`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/i18n@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10
  - @italia/checkbox@1.0.0-alpha.10

### `toolbar`

### Patch Changes

- [#333](https://github.com/italia/dev-kit-italia/pull/333) [`fd4d575`](https://github.com/italia/dev-kit-italia/commit/fd4d5757a716a1d266328b4e53f5180154720321) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Added it-toolbar component

- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10

### `tooltip`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/globals@1.0.0-alpha.10
  - @italia/button@1.0.0-alpha.10

### `transfer`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/i18n@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10

### `upload`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/i18n@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10
  - @italia/avatar@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10
  - @italia/progress@1.0.0-alpha.10

### `video`

### Patch Changes

- Aggiornamento della versione
- Updated dependencies [[`900b2f7`](https://github.com/italia/dev-kit-italia/commit/900b2f75dccf49d05325443f50f6215ad2f6d18b), [`a1bc1fb`](https://github.com/italia/dev-kit-italia/commit/a1bc1fb60b4adf11507d455e18a4fd900d41fe5a)]:
  - @italia/i18n@1.0.0-alpha.10
  - @italia/globals@1.0.0-alpha.10
  - @italia/button@1.0.0-alpha.10
  - @italia/checkbox@1.0.0-alpha.10
  - @italia/icon@1.0.0-alpha.10

## 1.0.0-alpha.1

### `timeline`

### Minor Changes

- Added timeline component (`it-timeline`, `it-timeline-element`, `it-timeline-point-list`, `it-timeline-point`)

## 1.0.0-alpha.0

### `dimmer`

### Primo rilascio

- Primo rilascio del componente `it-dimmer`.

## 0.1.0-alpha.2

### `accordion`

### Minor Changes

- [#111](https://github.com/italia/dev-kit-italia/pull/111) [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added accordion component

### Patch Changes

- Updated dependencies [[`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0), [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8), [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650), [`54837ca`](https://github.com/italia/dev-kit-italia/commit/54837ca890f854d8f6d8566208f9980505e3a731), [`16c9e6a`](https://github.com/italia/dev-kit-italia/commit/16c9e6ac28f624e7aff6759e0927083bac6b147a), [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e), [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0), [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0)]:
  - @italia/globals@0.1.0-alpha.2
  - @italia/button@0.1.0-alpha.2
  - @italia/icon@0.1.0-alpha.2

### `avatar`

### Minor Changes

- [#125](https://github.com/italia/dev-kit-italia/pull/125) [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Aggiunto componente it-avatar e integrato con chip e dropdown

### Patch Changes

- Updated dependencies [[`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0), [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8), [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650), [`54837ca`](https://github.com/italia/dev-kit-italia/commit/54837ca890f854d8f6d8566208f9980505e3a731), [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e), [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0), [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0)]:
  - @italia/globals@0.1.0-alpha.2
  - @italia/dropdown@0.1.0-alpha.2
  - @italia/i18n@0.1.0-alpha.2
  - @italia/icon@0.1.0-alpha.2

### `button`

### Minor Changes

- [#78](https://github.com/italia/dev-kit-italia/pull/78) [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b) Thanks [@pnicolli](https://github.com/pnicolli)! - Rinominato in Dev Kit Italia

- [#20](https://github.com/italia/dev-kit-italia/pull/20) [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0) Thanks [@pnicolli](https://github.com/pnicolli)! - Aggiornato il metodo base composeClass per usare clsx.

  Aggiunto ReactiveController per la gestione della tastiera.

- [#20](https://github.com/italia/dev-kit-italia/pull/20) [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0) Thanks [@pnicolli](https://github.com/pnicolli)! - Aggiunti i componenti popover e dropdown.

### Patch Changes

- [#106](https://github.com/italia/dev-kit-italia/pull/106) [`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed validation on untouched form submit

- [#114](https://github.com/italia/dev-kit-italia/pull/114) [`16c9e6a`](https://github.com/italia/dev-kit-italia/commit/16c9e6ac28f624e7aff6759e0927083bac6b147a) Thanks [@Fupete](https://github.com/Fupete)! - Migliorata la documentazione, corretti typo e alcune imprecisioni di formattazione.

- Updated dependencies [[`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0), [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8), [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650), [`54837ca`](https://github.com/italia/dev-kit-italia/commit/54837ca890f854d8f6d8566208f9980505e3a731), [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e), [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0), [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df)]:
  - @italia/globals@0.1.0-alpha.2
  - @italia/icon@0.1.0-alpha.2

### `chip`

### Minor Changes

- [#125](https://github.com/italia/dev-kit-italia/pull/125) [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Aggiunto componente it-avatar e integrato con chip e dropdown

- [#12](https://github.com/italia/dev-kit-italia/pull/12) [`b55e47d`](https://github.com/italia/dev-kit-italia/commit/b55e47d6ff95a400f82fe90959d8031eba1df04b) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added it-chip component

### Patch Changes

- Updated dependencies [[`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0), [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8), [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650), [`54837ca`](https://github.com/italia/dev-kit-italia/commit/54837ca890f854d8f6d8566208f9980505e3a731), [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e), [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0), [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df)]:
  - @italia/globals@0.1.0-alpha.2
  - @italia/avatar@0.1.0-alpha.2

### `dev-kit-italia`

### Minor Changes

- [#125](https://github.com/italia/dev-kit-italia/pull/125) [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Aggiunto componente it-avatar e integrato con chip e dropdown

- [#120](https://github.com/italia/dev-kit-italia/pull/120) [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Refactor form component and created FormControl extendable class"

- [#78](https://github.com/italia/dev-kit-italia/pull/78) [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b) Thanks [@pnicolli](https://github.com/pnicolli)! - Rinominato in Dev Kit Italia

### Patch Changes

- [#118](https://github.com/italia/dev-kit-italia/pull/118) [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added sticky component

- [#15](https://github.com/italia/dev-kit-italia/pull/15) [`e8cc612`](https://github.com/italia/dev-kit-italia/commit/e8cc61276214b310a3da2c25788b5d1ca4725946) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added footer documentation

- [#114](https://github.com/italia/dev-kit-italia/pull/114) [`16c9e6a`](https://github.com/italia/dev-kit-italia/commit/16c9e6ac28f624e7aff6759e0927083bac6b147a) Thanks [@Fupete](https://github.com/Fupete)! - Migliorata la documentazione, corretti typo e alcune imprecisioni di formattazione.

- [#122](https://github.com/italia/dev-kit-italia/pull/122) [`4872759`](https://github.com/italia/dev-kit-italia/commit/4872759870bb27887338b9e48f8a52f7050b86b0) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Moved examples under parent folder /examples

- [#111](https://github.com/italia/dev-kit-italia/pull/111) [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added accordion component

- Updated dependencies [[`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0), [`7c7bd77`](https://github.com/italia/dev-kit-italia/commit/7c7bd77816c5fcc78ec20ad64b609fa24c7f31df), [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8), [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650), [`60e4a40`](https://github.com/italia/dev-kit-italia/commit/60e4a405b4ce5c683dfd147d0f21fc68d773480f), [`54837ca`](https://github.com/italia/dev-kit-italia/commit/54837ca890f854d8f6d8566208f9980505e3a731), [`16c9e6a`](https://github.com/italia/dev-kit-italia/commit/16c9e6ac28f624e7aff6759e0927083bac6b147a), [`c654f09`](https://github.com/italia/dev-kit-italia/commit/c654f093c4e9800c62ccf39b512cdec7d58d4815), [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e), [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0), [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0), [`b55e47d`](https://github.com/italia/dev-kit-italia/commit/b55e47d6ff95a400f82fe90959d8031eba1df04b)]:
  - @italia/button@0.1.0-alpha.2
  - @italia/input@0.1.0-alpha.2
  - @italia/section@0.1.0-alpha.2
  - @italia/dropdown@0.1.0-alpha.2
  - @italia/avatar@0.1.0-alpha.2
  - @italia/chip@0.1.0-alpha.2
  - @italia/sticky@0.1.0-alpha.2
  - @italia/video@0.1.0-alpha.2
  - @italia/radio@0.1.0-alpha.2
  - @italia/popover@0.1.0-alpha.2
  - @italia/i18n@0.1.0-alpha.2
  - @italia/icon@0.1.0-alpha.2
  - @italia/accordion@0.1.0-alpha.2

### `dropdown`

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

### `globals`

### Minor Changes

- [#125](https://github.com/italia/dev-kit-italia/pull/125) [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Aggiunto componente it-avatar e integrato con chip e dropdown

- [#118](https://github.com/italia/dev-kit-italia/pull/118) [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added sticky component

- [#130](https://github.com/italia/dev-kit-italia/pull/130) [`54837ca`](https://github.com/italia/dev-kit-italia/commit/54837ca890f854d8f6d8566208f9980505e3a731) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Implemented radio components

- [#120](https://github.com/italia/dev-kit-italia/pull/120) [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Refactor form component and created FormControl extendable class"

- [#78](https://github.com/italia/dev-kit-italia/pull/78) [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b) Thanks [@pnicolli](https://github.com/pnicolli)! - Rinominato in Dev Kit Italia

- [#20](https://github.com/italia/dev-kit-italia/pull/20) [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0) Thanks [@pnicolli](https://github.com/pnicolli)! - Aggiornato il metodo base composeClass per usare clsx.

  Aggiunto ReactiveController per la gestione della tastiera.

- [#111](https://github.com/italia/dev-kit-italia/pull/111) [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added accordion component

### Patch Changes

- [#106](https://github.com/italia/dev-kit-italia/pull/106) [`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed validation on untouched form submit

- Updated dependencies [[`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b)]:
  - @italia/i18n@0.1.0-alpha.2

### `i18n`

### Minor Changes

- [#78](https://github.com/italia/dev-kit-italia/pull/78) [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b) Thanks [@pnicolli](https://github.com/pnicolli)! - Rinominato in Dev Kit Italia

### `icon`

### Minor Changes

- [#78](https://github.com/italia/dev-kit-italia/pull/78) [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b) Thanks [@pnicolli](https://github.com/pnicolli)! - Rinominato in Dev Kit Italia

- [#20](https://github.com/italia/dev-kit-italia/pull/20) [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0) Thanks [@pnicolli](https://github.com/pnicolli)! - Aggiornato il metodo base composeClass per usare clsx.

  Aggiunto ReactiveController per la gestione della tastiera.

### Patch Changes

- Updated dependencies [[`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0), [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8), [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650), [`54837ca`](https://github.com/italia/dev-kit-italia/commit/54837ca890f854d8f6d8566208f9980505e3a731), [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e), [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0), [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df)]:
  - @italia/globals@0.1.0-alpha.2

### `input`

### Minor Changes

- [#120](https://github.com/italia/dev-kit-italia/pull/120) [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Refactor form component and created FormControl extendable class"

- [#78](https://github.com/italia/dev-kit-italia/pull/78) [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b) Thanks [@pnicolli](https://github.com/pnicolli)! - Rinominato in Dev Kit Italia

### Patch Changes

- [#106](https://github.com/italia/dev-kit-italia/pull/106) [`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Fixed validation on untouched form submit

- [#114](https://github.com/italia/dev-kit-italia/pull/114) [`16c9e6a`](https://github.com/italia/dev-kit-italia/commit/16c9e6ac28f624e7aff6759e0927083bac6b147a) Thanks [@Fupete](https://github.com/Fupete)! - Migliorata la documentazione, corretti typo e alcune imprecisioni di formattazione.

- [#121](https://github.com/italia/dev-kit-italia/pull/121) [`c654f09`](https://github.com/italia/dev-kit-italia/commit/c654f093c4e9800c62ccf39b512cdec7d58d4815) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Number input

- Updated dependencies [[`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0), [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8), [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650), [`54837ca`](https://github.com/italia/dev-kit-italia/commit/54837ca890f854d8f6d8566208f9980505e3a731), [`16c9e6a`](https://github.com/italia/dev-kit-italia/commit/16c9e6ac28f624e7aff6759e0927083bac6b147a), [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e), [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0), [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0)]:
  - @italia/globals@0.1.0-alpha.2
  - @italia/button@0.1.0-alpha.2
  - @italia/i18n@0.1.0-alpha.2
  - @italia/icon@0.1.0-alpha.2

### `popover`

### Minor Changes

- [#78](https://github.com/italia/dev-kit-italia/pull/78) [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b) Thanks [@pnicolli](https://github.com/pnicolli)! - Rinominato in Dev Kit Italia

- [#20](https://github.com/italia/dev-kit-italia/pull/20) [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0) Thanks [@pnicolli](https://github.com/pnicolli)! - Aggiunti i componenti popover e dropdown.

### Patch Changes

- Updated dependencies [[`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0), [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8), [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650), [`54837ca`](https://github.com/italia/dev-kit-italia/commit/54837ca890f854d8f6d8566208f9980505e3a731), [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e), [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0), [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df)]:
  - @italia/globals@0.1.0-alpha.2

### `radio`

### Minor Changes

- [#130](https://github.com/italia/dev-kit-italia/pull/130) [`54837ca`](https://github.com/italia/dev-kit-italia/commit/54837ca890f854d8f6d8566208f9980505e3a731) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Implemented radio components

### Patch Changes

- Updated dependencies [[`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0), [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8), [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650), [`54837ca`](https://github.com/italia/dev-kit-italia/commit/54837ca890f854d8f6d8566208f9980505e3a731), [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e), [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0), [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df)]:
  - @italia/globals@0.1.0-alpha.2

### `section`

### Minor Changes

- [#14](https://github.com/italia/dev-kit-italia/pull/14) [`7c7bd77`](https://github.com/italia/dev-kit-italia/commit/7c7bd77816c5fcc78ec20ad64b609fa24c7f31df) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added it-section component

- [#78](https://github.com/italia/dev-kit-italia/pull/78) [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b) Thanks [@pnicolli](https://github.com/pnicolli)! - Rinominato in Dev Kit Italia

### Patch Changes

- Updated dependencies [[`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0), [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8), [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650), [`54837ca`](https://github.com/italia/dev-kit-italia/commit/54837ca890f854d8f6d8566208f9980505e3a731), [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e), [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0), [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df)]:
  - @italia/globals@0.1.0-alpha.2
  - @italia/icon@0.1.0-alpha.2

### `sticky`

### Minor Changes

- [#118](https://github.com/italia/dev-kit-italia/pull/118) [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650) Thanks [@deodorhunter](https://github.com/deodorhunter)! - Added sticky component

### Patch Changes

- Updated dependencies [[`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0), [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8), [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650), [`54837ca`](https://github.com/italia/dev-kit-italia/commit/54837ca890f854d8f6d8566208f9980505e3a731), [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e), [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0), [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df)]:
  - @italia/globals@0.1.0-alpha.2

### `video`

### Minor Changes

- [#78](https://github.com/italia/dev-kit-italia/pull/78) [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b) Thanks [@pnicolli](https://github.com/pnicolli)! - Rinominato in Dev Kit Italia

### Patch Changes

- [#104](https://github.com/italia/dev-kit-italia/pull/104) [`60e4a40`](https://github.com/italia/dev-kit-italia/commit/60e4a405b4ce5c683dfd147d0f21fc68d773480f) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Unify language attribute for translations of it-video. Now only `lang` attribute works.

- Updated dependencies [[`8f6b980`](https://github.com/italia/dev-kit-italia/commit/8f6b98046ceeb5ef69f4a31b0866d2659dc75bb0), [`3fed78e`](https://github.com/italia/dev-kit-italia/commit/3fed78ef91bc13d0b035fe93928a0e37e93769a8), [`0cce260`](https://github.com/italia/dev-kit-italia/commit/0cce2609f1cceafe234752515a07dad09f791650), [`54837ca`](https://github.com/italia/dev-kit-italia/commit/54837ca890f854d8f6d8566208f9980505e3a731), [`16c9e6a`](https://github.com/italia/dev-kit-italia/commit/16c9e6ac28f624e7aff6759e0927083bac6b147a), [`7122eec`](https://github.com/italia/dev-kit-italia/commit/7122eec5bdf1fecfe66b1aabc0226c70aff48e2e), [`21d2248`](https://github.com/italia/dev-kit-italia/commit/21d22487a1a0df53243b74649259d9a1a371b03b), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0), [`27fb740`](https://github.com/italia/dev-kit-italia/commit/27fb74084e3807ab9b2c1ee37ebb765607bee2df), [`aaee9d2`](https://github.com/italia/dev-kit-italia/commit/aaee9d239947841503c728b93bda29a7446bfee0)]:
  - @italia/globals@0.1.0-alpha.2
  - @italia/button@0.1.0-alpha.2
  - @italia/i18n@0.1.0-alpha.2
  - @italia/icon@0.1.0-alpha.2
  - @italia/accordion@0.1.0-alpha.2

## 0.1.0-alpha.1

### `button`

### Patch Changes

- [#13](https://github.com/italia/dev-kit-italia/pull/13) [`05429af`](https://github.com/italia/dev-kit-italia/commit/05429af9465b4af9b8301fc60691263dffcc00d7) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Aggiunto componente it-input e gestita la validazione di form.

- [#101](https://github.com/italia/dev-kit-italia/pull/101) [`b00b252`](https://github.com/italia/dev-kit-italia/commit/b00b252d12958a8bbbb1627c14a00a0ea704f96f) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Reflect props needed for css styles, to fix React integration

- Updated dependencies [[`05429af`](https://github.com/italia/dev-kit-italia/commit/05429af9465b4af9b8301fc60691263dffcc00d7), [`b00b252`](https://github.com/italia/dev-kit-italia/commit/b00b252d12958a8bbbb1627c14a00a0ea704f96f)]:
  - @italia/globals@0.1.0-alpha.1
  - @italia/icon@0.1.0-alpha.1

### `globals`

### Minor Changes

- [#13](https://github.com/italia/dev-kit-italia/pull/13) [`05429af`](https://github.com/italia/dev-kit-italia/commit/05429af9465b4af9b8301fc60691263dffcc00d7) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Aggiunto componente it-input e gestita la validazione di form.

### Patch Changes

- Updated dependencies [[`05429af`](https://github.com/italia/dev-kit-italia/commit/05429af9465b4af9b8301fc60691263dffcc00d7)]:
  - @italia/i18n@0.1.0-alpha.1

### `i18n`

### Minor Changes

- [#13](https://github.com/italia/dev-kit-italia/pull/13) [`05429af`](https://github.com/italia/dev-kit-italia/commit/05429af9465b4af9b8301fc60691263dffcc00d7) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Aggiunto componente it-input e gestita la validazione di form.

### `icon`

### Patch Changes

- [#13](https://github.com/italia/dev-kit-italia/pull/13) [`05429af`](https://github.com/italia/dev-kit-italia/commit/05429af9465b4af9b8301fc60691263dffcc00d7) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Aggiunto componente it-input e gestita la validazione di form.

- [#101](https://github.com/italia/dev-kit-italia/pull/101) [`b00b252`](https://github.com/italia/dev-kit-italia/commit/b00b252d12958a8bbbb1627c14a00a0ea704f96f) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Reflect props needed for css styles, to fix React integration

- Updated dependencies [[`05429af`](https://github.com/italia/dev-kit-italia/commit/05429af9465b4af9b8301fc60691263dffcc00d7)]:
  - @italia/globals@0.1.0-alpha.1

### `video`

### Patch Changes

- [#13](https://github.com/italia/dev-kit-italia/pull/13) [`05429af`](https://github.com/italia/dev-kit-italia/commit/05429af9465b4af9b8301fc60691263dffcc00d7) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Aggiunto componente it-input e gestita la validazione di form.

- [#101](https://github.com/italia/dev-kit-italia/pull/101) [`b00b252`](https://github.com/italia/dev-kit-italia/commit/b00b252d12958a8bbbb1627c14a00a0ea704f96f) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Reflect props needed for css styles, to fix React integration

- Updated dependencies [[`05429af`](https://github.com/italia/dev-kit-italia/commit/05429af9465b4af9b8301fc60691263dffcc00d7), [`b00b252`](https://github.com/italia/dev-kit-italia/commit/b00b252d12958a8bbbb1627c14a00a0ea704f96f)]:
  - @italia/globals@0.1.0-alpha.1
  - @italia/i18n@0.1.0-alpha.1
  - @italia/button@0.1.0-alpha.1
  - @italia/icon@0.1.0-alpha.1

## 0.1.0-alpha.0

### `input`

### Minor Changes

- [#13](https://github.com/italia/dev-kit-italia/pull/13) [`05429af`](https://github.com/italia/dev-kit-italia/commit/05429af9465b4af9b8301fc60691263dffcc00d7) Thanks [@giuliaghisini](https://github.com/giuliaghisini)! - Aggiunto componente it-input e gestita la validazione di form.

### Patch Changes

- Updated dependencies [[`05429af`](https://github.com/italia/dev-kit-italia/commit/05429af9465b4af9b8301fc60691263dffcc00d7), [`b00b252`](https://github.com/italia/dev-kit-italia/commit/b00b252d12958a8bbbb1627c14a00a0ea704f96f)]:
  - @italia/globals@0.1.0-alpha.1
  - @italia/i18n@0.1.0-alpha.1
  - @italia/button@0.1.0-alpha.1
  - @italia/icon@0.1.0-alpha.1

### `pagination`

- Versione iniziale del componente pagination

## 0.0.1-alpha.0

### `accordion`

### Patch Changes

- [#95](https://github.com/italia/dev-kit-italia/pull/95) [`5e6ae5a`](https://github.com/italia/dev-kit-italia/commit/5e6ae5ae7ef1aad2c6e7871d91b4aec94ee5a6c3) Thanks [@pnicolli](https://github.com/pnicolli)! - Aggiunta configurazione di rilascio tramite changesets

- Updated dependencies [[`5e6ae5a`](https://github.com/italia/dev-kit-italia/commit/5e6ae5ae7ef1aad2c6e7871d91b4aec94ee5a6c3)]:
  - @italia/globals@0.0.1-alpha.0

### `button`

### Patch Changes

- [#95](https://github.com/italia/dev-kit-italia/pull/95) [`5e6ae5a`](https://github.com/italia/dev-kit-italia/commit/5e6ae5ae7ef1aad2c6e7871d91b4aec94ee5a6c3) Thanks [@pnicolli](https://github.com/pnicolli)! - Aggiunta configurazione di rilascio tramite changesets

- Updated dependencies [[`5e6ae5a`](https://github.com/italia/dev-kit-italia/commit/5e6ae5ae7ef1aad2c6e7871d91b4aec94ee5a6c3)]:
  - @italia/globals@0.0.1-alpha.0
  - @italia/icon@0.0.1-alpha.0

### `globals`

### Patch Changes

- [#95](https://github.com/italia/dev-kit-italia/pull/95) [`5e6ae5a`](https://github.com/italia/dev-kit-italia/commit/5e6ae5ae7ef1aad2c6e7871d91b4aec94ee5a6c3) Thanks [@pnicolli](https://github.com/pnicolli)! - Aggiunta configurazione di rilascio tramite changesets

- Updated dependencies [[`5e6ae5a`](https://github.com/italia/dev-kit-italia/commit/5e6ae5ae7ef1aad2c6e7871d91b4aec94ee5a6c3)]:
  - @italia/i18n@0.0.1-alpha.0

### `i18n`

### Patch Changes

- [#95](https://github.com/italia/dev-kit-italia/pull/95) [`5e6ae5a`](https://github.com/italia/dev-kit-italia/commit/5e6ae5ae7ef1aad2c6e7871d91b4aec94ee5a6c3) Thanks [@pnicolli](https://github.com/pnicolli)! - Aggiunta configurazione di rilascio tramite changesets

### `icon`

### Patch Changes

- [#95](https://github.com/italia/dev-kit-italia/pull/95) [`5e6ae5a`](https://github.com/italia/dev-kit-italia/commit/5e6ae5ae7ef1aad2c6e7871d91b4aec94ee5a6c3) Thanks [@pnicolli](https://github.com/pnicolli)! - Aggiunta configurazione di rilascio tramite changesets

- Updated dependencies [[`5e6ae5a`](https://github.com/italia/dev-kit-italia/commit/5e6ae5ae7ef1aad2c6e7871d91b4aec94ee5a6c3)]:
  - @italia/globals@0.0.1-alpha.0

### `video`

### Patch Changes

- [#95](https://github.com/italia/dev-kit-italia/pull/95) [`5e6ae5a`](https://github.com/italia/dev-kit-italia/commit/5e6ae5ae7ef1aad2c6e7871d91b4aec94ee5a6c3) Thanks [@pnicolli](https://github.com/pnicolli)! - Aggiunta configurazione di rilascio tramite changesets

- Updated dependencies [[`5e6ae5a`](https://github.com/italia/dev-kit-italia/commit/5e6ae5ae7ef1aad2c6e7871d91b4aec94ee5a6c3)]:
  - @italia/button@0.0.1-alpha.0
  - @italia/globals@0.0.1-alpha.0
  - @italia/i18n@0.0.1-alpha.0
  - @italia/icon@0.0.1-alpha.0

## [0.1.0-alpha.2] - 2025-12-01

### `modal`

### Added

- Implementazione iniziale del componente `it-modal`
- Supporto completo accessibilità WAI-ARIA
- Varianti: alert, popconfirm, link-list
- Dimensioni: sm, lg, xl
- Posizionamento: center, left, right
- Focus trap e gestione tastiera
- Eventi: it-modal-show, it-modal-shown, it-modal-hide, it-modal-hidden

## [1.0.0-alpha.6] - Initial Release

### `toolbar`

### Added

- New `it-toolbar` web component for navigation menus with icon-based items
- Support for three size variants:
  - `lg` (large, default): Shows labels and icons
  - `md` (medium): Hides labels visually, uses `.visually-hidden` spans for accessibility
  - `sm` (small): Hides labels visually, uses `.visually-hidden` spans for accessibility
- Support for two orientation variants:
  - `horizontal` (default): Items arranged in a row
  - `vertical`: Items arranged in a column
- Badge support for notifications and unread content indicators
- Divider support for grouping logical menu sections
- Active state support via `.active` CSS class on items
- Disabled state support via `.disabled` class and `disabled` attribute
- Full WCAG 2.1 AA accessibility compliance
- Complete Storybook documentation with multiple story examples
- Comprehensive test suite covering accessibility and properties
- Example implementations for all supported frameworks:
  - React
  - Angular
  - Vue
  - Svelte
  - Vanilla JavaScript

### Features

- Accessible navigation component following Bootstrap Italia design system
- Responsive design that adapts to container width
- Dark mode support via `dark` attribute
- Customizable aria-label via `it-aria-label` attribute
- Slot-based content model for flexible item structure
- CSS part exposure for styling via `::part()` pseudo-elements:
  - `toolbar-container`: Main nav element
  - `toolbar-list`: The ul element

### Documentation

- MDX documentation file with examples and usage guidelines
- README with installation and usage instructions
- References to Designers Italia and Bootstrap Italia design documentation

### Files Created

- `/packages/toolbar/src/it-toolbar.ts` - Main component
- `/packages/toolbar/src/types.ts` - TypeScript types
- `/packages/toolbar/src/index.ts` - Module exports
- `/packages/toolbar/src/toolbar.scss` - Placeholder for styles (FOUC prevention not implemented)
- `/packages/toolbar/stories/it-toolbar.stories.ts` - Storybook stories
- `/packages/toolbar/stories/it-toolbar.mdx` - Storybook documentation
- `/packages/toolbar/test/it-toolbar.test.ts` - Test suite
- `/packages/toolbar/package.json` - Package configuration
- Configuration files (tsconfig.json, rollup.config.js, web-test-runner.config.js)
- `/examples/react-app/src/pages/Toolbar.jsx` - React example
- `/examples/angular-app/src/app/pages/toolbar.component.ts|html` - Angular example
- `/examples/vue-app/src/pages/Toolbar.vue` - Vue example
- `/examples/svelte-app/src/pages/Toolbar.svelte` - Svelte example
- `/examples/vanilla-app/src/toolbar.html` - Vanilla JavaScript example

