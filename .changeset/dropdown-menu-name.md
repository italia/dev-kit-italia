---
'@italia/dropdown': patch
---

it-dropdown: with `it-role="menu"`, `listbox` and `tree` the trigger now names the element that has the role: `aria-labelledby` was on its container, which has no role, so screen readers found a menu without a name
