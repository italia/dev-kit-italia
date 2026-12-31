---
'@italia/autocomplete': patch
'@italia/checkbox': patch
'@italia/radio': patch
'@italia/rating': patch
'@italia/select': patch
'@italia/toggle': patch
'@italia/upload': patch
---

The other form controls go back to their initial state on form reset too: `it-select`, `it-radio-group`, `it-rating`, `it-checkbox`, `it-toggle` and their groups used to be emptied, `it-autocomplete` kept showing the old text, and the uploads kept the chosen file. The initial state is the one of the first render: options added to a group later, for example after a request, are not part of it.
