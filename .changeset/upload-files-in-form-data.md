---
'@italia/globals': patch
'@italia/upload': patch
---

Fix the file chosen in `it-upload-avatar` and `it-upload-drag-drop` not being sent with the form: `FormData` received the text `[object File]` and an empty entry instead of the file, and an error was thrown when no file was selected.
