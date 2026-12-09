---
'@italia/timeline': patch
---

The timeline points read the font family from `--bsi-font-sans` instead of the Bootstrap Italia `$font-family-sans-serif` Sass variable, so they follow the font token when it is customised. The token has no Geneva, Tahoma, sans-serif fallback: they are used only if Titillium Web is not loaded.
