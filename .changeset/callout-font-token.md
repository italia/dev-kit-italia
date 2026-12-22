---
'@italia/callout': patch
---

The callout reads its default font family from `--bsi-font-serif` instead of the Bootstrap Italia `$font-family-serif` Sass variable, so it follows the font token when it is customised. The token has no Georgia, serif fallback: they are used only if Lora is not loaded.
