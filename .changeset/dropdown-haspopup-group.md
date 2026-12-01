---
'@italia/dropdown': minor
---

it-dropdown: with the default `it-role="list"` the trigger no longer announces a menu (`aria-haspopup` is `false` instead of `true`), as in Bootstrap Italia (italia/bootstrap-italia#2001): the attribute is kept for `it-role="menu"`, `listbox` and `tree`. The menu container is a `role="group"` named by the trigger only when the `header` slot has content, or when the new boolean attribute `it-menu-group` is set; a plain list of links has neither the role nor `aria-labelledby`, which ARIA does not allow on an element without a role. With the other roles the menu keeps `aria-labelledby` as before.
