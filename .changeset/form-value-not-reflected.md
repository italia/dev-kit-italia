---
'@italia/autocomplete': minor
'@italia/checkbox': minor
'@italia/globals': minor
'@italia/input': minor
'@italia/select': minor
'@italia/toggle': minor
'@italia/transfer': minor
---

**Breaking:** `it-input`, `it-select`, `it-autocomplete`, `it-transfer` and the checkbox and toggle groups no longer copy their current value to the `value` attribute (#645). What the user types, passwords included, used to end up in the HTML of the page, where session recorders and error trackers can read it.

The `value` attribute still sets the initial value. Read the current one from the `value` property: `getAttribute('value')` and `[value="…"]` selectors only see what the markup set. The `value` of `it-checkbox` and `it-toggle`, `it-radio-group` and `it-rating` are unchanged.
