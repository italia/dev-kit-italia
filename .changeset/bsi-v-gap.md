---
'@italia/accordion': patch
'@italia/carousel': patch
'@italia/timeline': patch
'@italia/transfer': patch
'@italia/dev-kit-italia': patch
---

Carousel, timeline and transfer no longer read the Bootstrap Italia Sass variable `$v-gap`, which is removed there: margins, paddings and gaps read the `--bsi-spacing-*` token with the same value, sizes and positions carry their value. The accordion focus rule no longer reads `--bsi-accordion-btn-focus-box-shadow`, a property with no effect that Bootstrap Italia removes. No visual change.
