---
'@italia/pagination': patch
---

The pagination no longer reads the Bootstrap Italia `$pagination-*` Sass variables: the font size reads `--bsi-pagination-font-size` without the Sass fallback, the link transition is written in Dev Kit, and the rounded corners of the first and last item no longer depend on a Sass condition. No visual change.
