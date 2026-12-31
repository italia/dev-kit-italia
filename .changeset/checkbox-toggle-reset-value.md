---
'@italia/checkbox': patch
'@italia/toggle': patch
---

`it-checkbox` and `it-toggle` keep their `value` after a form reset (#649): they used to lose it and submit an empty entry plus `true`. Without a `value`, they submit only `true`.
