---
name: CSS @import ordering in Tailwind v4 projects
description: Google Fonts @import must come before @theme blocks in index.css or PostCSS throws a parse error
---

## Rule
In `index.css` for Tailwind v4 projects, all `@import` statements must come before any other CSS statements. Place Google Fonts `@import url(...)` immediately after `@import "tailwindcss"` and `@import "tw-animate-css"`.

## Why
PostCSS requires `@import` to precede all other statements (except `@charset` and empty `@layer`). When `@theme inline {}` or `:root {}` blocks appear before a `@import url(...)`, PostCSS throws:
```
@import must precede all other statements (besides @charset or empty @layer)
```

## How to apply
Whenever a DESIGN subagent adds Google Fonts (or any external CSS import), check that it's at the top of `index.css` — not after `@theme inline {}` or `:root {}`. Move it up if needed.
