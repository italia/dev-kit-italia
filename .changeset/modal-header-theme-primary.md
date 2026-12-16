---
'@italia/header': patch
'@italia/dev-kit-italia': patch
---

**Breaking:** the `modal-header-theme` attribute of `it-header` takes `primary` instead of `dark` for the mobile modal header on the primary color background (class `modal-header-theme-primary` instead of `modal-header-theme-dark`). `dark` is no longer accepted: replace `modal-header-theme="dark"` with `modal-header-theme="primary"`. `light` is unchanged.
