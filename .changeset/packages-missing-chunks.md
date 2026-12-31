---
'@italia/accordion': patch
'@italia/bottom-nav': patch
'@italia/breadcrumbs': patch
'@italia/callout': patch
'@italia/carousel': patch
'@italia/checkbox': patch
'@italia/collapse': patch
'@italia/dropdown': patch
'@italia/globals': patch
'@italia/pagination': patch
'@italia/progress': patch
'@italia/radio': patch
'@italia/rating': patch
'@italia/stepper': patch
'@italia/sticky': patch
'@italia/tabs': patch
'@italia/thumbnav': patch
'@italia/timeline': patch
'@italia/toggle': patch
'@italia/toolbar': patch
'@italia/transfer': patch
'@italia/upload': patch
---

Fix the single packages that could not be imported from npm (#648): the files shared between their modules were built outside `dist/src`, the only folder that is published.

`@italia/globals` now lists `tslib` among its dependencies, and `@italia/collapse` ships the `it-collapse-base.js` file it already declared among its exports.
