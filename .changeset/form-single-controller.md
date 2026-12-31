---
'@italia/radio': patch
'@italia/rating': patch
'@italia/transfer': patch
---

`it-radio-group`, `it-rating` and `it-transfer` submit their value once: they used to send it twice under the same name.

`it-transfer` goes back to its initial lists on form reset: it used to submit an empty value while the moved items stayed on screen. The reset fires the cancelable `it-transfer` event with action `reset`: if you cancel it, the lists stay as they are.
