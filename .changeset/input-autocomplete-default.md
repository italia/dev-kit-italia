---
'@italia/input': minor
---

`it-input` no longer sets `autocomplete="off"` on its own: without the attribute the browser decides, as with a native field, and may suggest saved data. `autocomplete="off"` on the form still applies. Set `autocomplete="off"` to keep the previous behaviour.
