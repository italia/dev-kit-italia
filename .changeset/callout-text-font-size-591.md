---
'@italia/callout': patch
---

**Breaking:** renamed the custom property `--bsi-callout-text-size` to `--bsi-callout-text-font-size`, the name Bootstrap Italia uses. Defaults unchanged (`16px`, `18px` with `big-text`). Set it on `it-callout::part(callout)`: the paragraphs inherit it from there, where Bootstrap Italia declares its own default, so a value on the `it-callout` element alone no longer reaches them.
