---
'@italia/timeline': patch
---

The timeline no longer reads the Bootstrap Italia `$timeline-*` Sass variables: the pin, line and padding values read the same tokens Bootstrap Italia uses (`--bsi-spacing-xs`, `--bsi-border-thick`, `--bsi-border-broad`, `--bsi-color-background-inverse`, `--bsi-color-background-primary-deep`) or carry the same value. No visual change.
