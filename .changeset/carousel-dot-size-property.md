---
'@italia/carousel': patch
---

The carousel pagination dots read their size from `--bsi-carousel-pagination-dot-size` instead of the Bootstrap Italia `$crs-dots-dimension` Sass variable, so the size can be customised like in Bootstrap Italia. The default is `1rem` instead of `16px`: the same size unless the browser font size is changed.
