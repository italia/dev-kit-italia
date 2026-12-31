---
'@italia/globals': patch
'@italia/upload': patch
---

`it-upload-avatar` and `it-upload-drag-drop` now submit the chosen file with the form (#647). They used to send an empty entry plus the text `[object File]`, and raised an error in the console when no file was chosen.

`it-upload-avatar` with a pre-filled `src` and no new file now submits nothing: it used to send the image URL as text.
