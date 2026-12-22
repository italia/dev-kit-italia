---
'@italia/dimmer': patch
'@italia/header': patch
'@italia/progress': patch
---

Ready for the Bootstrap Italia color utilities on the tokens (italia/bootstrap-italia#1651): the dimmer variants and the separator of the header modal navigation read the semantic tokens instead of the `--bsi-primary-rgb`, `--bsi-dark-rgb` and `--bsi-300` properties, which Bootstrap Italia removes; `it-progress` with `color="info"` renders the bar with `bg-secondary`, the main name of the `info` alias. No visual change.
