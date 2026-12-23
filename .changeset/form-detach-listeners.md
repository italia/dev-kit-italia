---
'@italia/globals': patch
---

Fix form controls removed from a form that still contains other controls: they kept their `submit`, `formdata` and `reset` listeners, so a removed required field went on blocking the submit and a control moved to another form was still sent with the old one.
