---
'@italia/dropdown': patch
'@italia/popover': patch
---

Dropdown, side placements: the arrow points at the middle of the trigger again. With `right-start` and `left-start` the panel rises until the arrow sits 30px from its top edge, where Bootstrap Italia draws the notch of `.dropend` and `.dropstart`: 6px next to a button, 18px next to the one-line `link` trigger. Before, the arrow sat 10px below the middle of a button and further down next to the `link` trigger, because the popover still added a 10px shift that compensated an open animation no longer applied. The other placements keep the panel on the trigger's axis.
