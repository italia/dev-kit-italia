---
'@italia/modal': patch
---

Removed the `body.modal-open` rule from the global styles: the component already sets the same properties inline when it locks the scroll. The `modal-open` class is still added to `<body>`. No visual change.
