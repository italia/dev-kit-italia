---
'@italia/globals': minor
'@italia/input': minor
'@italia/stepper': patch
---

Pressing Enter in `it-input` submits the form, like a native field (#649): through the form's submit button, or directly when the form has no button and a single text field.

If you worked around this with a script that submits on Enter, remove it or call `preventDefault()` on the key event (`keydown` or `keypress`), otherwise the form is submitted twice. A form that must not be submitted this way, such as one inside `it-stepper`, can cancel its `submit` event: the stepper stories and the example apps now do.
