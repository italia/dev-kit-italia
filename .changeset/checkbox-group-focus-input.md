---
'@italia/checkbox': patch
---

Checkbox in a group: the invisible input no longer grows to the full width on focus, so it keeps the box of the control drawn on the right, where screen readers draw their focus outline (italia/bootstrap-italia#1723). The label still grows, so the visible focus ring is unchanged. `it-toggle` inherits the checkbox styles and gets the same fix.
