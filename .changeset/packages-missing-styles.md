---
'@italia/radio': patch
'@italia/rating': patch
'@italia/sticky': patch
'@italia/tabs': patch
---

Publish the `styles` folder, which these packages already declared among their exports: importing `@italia/tabs/styles/globals.scss`, for example, used to fail (#648).
