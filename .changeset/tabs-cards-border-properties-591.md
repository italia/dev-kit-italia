---
'@italia/tabs': patch
---

The card variant of `it-tabs` now reads `--bsi-tab-border-width-cards` and `--bsi-tab-border-color-cards`, as Bootstrap Italia does: the border of the tabs and the line under the tab list follow them. The two properties were declared on `it-tab` but never read. Defaults unchanged (`1px`, `--bsi-color-border-subtle`); set them on `it-tabs::part(tablist)`.
