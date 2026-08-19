# Style guide sample — Tailwind component reference

One page in the exact format a client receives: design tokens defined once in `tailwind.config.js`, components shown in every state, and the real markup underneath each one, ready to copy.

**Live:** https://umanga907.github.io/tailwind-style-guide-sample/

## What it demonstrates

- **Tokens as config, not documentation.** Colors, type scale and control radius live in `tailwind.config.js`. The guide reads from the same source the codebase does, so the two cannot drift apart.
- **Every state, not the happy path.** Buttons show hover, focus, disabled and loading. Form fields show default, focus, error, success and disabled. The states are where teams start improvising, so they are written down first.
- **Copyable markup.** Each component carries its exact classes in a snippet with a copy button. A developer should never have to translate a picture into code.
- **Accessibility inside the components.** Visible focus on everything interactive, AA contrast on all text pairings, errors tied to fields with `aria-describedby`, `aria-busy` on loading, `prefers-reduced-motion` respected globally. Pages built from these components inherit all of it.

## Build

```
npx tailwindcss@3 -c tailwind.config.js -i input.css -o styles.css --minify
```

Static output, no framework, no runtime dependencies.

---

By [Umanga Shrestha](https://umangashrestha.com.np) — design engineer, Kathmandu.
