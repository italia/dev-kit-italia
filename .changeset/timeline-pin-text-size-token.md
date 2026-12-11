---
'@italia/timeline': patch
---

On desktop the pin text of the timeline reads `--bsi-font-size-3` (16px) instead of the Bootstrap Italia `$font-size-base` Sass variable (1rem), as Bootstrap Italia does. Same size with the default browser font size; Bootstrap Italia 3 removes `$font-size-base`.
