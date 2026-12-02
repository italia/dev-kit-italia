---
'@italia/megamenu': patch
'@italia/dropdown': patch
---

With the default list role the megamenu trigger has `aria-haspopup="false"`, as in the dropdown, instead of announcing an application menu. The dropdown no longer sets `aria-orientation` on the `list` role with `full-width`, where it is not allowed; menu, listbox and tree keep `horizontal` with `full-width`.
