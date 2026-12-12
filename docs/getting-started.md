# Getting started

[← Docs](README.md)

CassetteCSS is one stylesheet plus an optional script for the interactive components. There's nothing to configure and no runtime dependencies.

## Install

### CDN

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/thomaspcole/cassettecss@latest/dist/cassettecss.css" />
<script type="module" src="https://cdn.jsdelivr.net/gh/thomaspcole/cassettecss@latest/dist/cassettecss.es.js"></script>
```

In production, swap `@latest` for a release tag (for example `@v1.1`) so an update can't change your page underneath you.

Prefer a classic script? `dist/cassettecss.umd.js` sets a global `window.CassetteCSS`:

```html
<script src="https://cdn.jsdelivr.net/gh/thomaspcole/cassettecss@latest/dist/cassettecss.umd.js"></script>
```

### Download

Every [release](https://github.com/thomaspcole/cassettecss/releases/latest) has `cassettecss.css`, `cassettecss.es.js`, `cassettecss.umd.js` and a zip of all three attached.

### npm (from GitHub)

The package isn't on the npm registry, but you can install it straight from GitHub because the built files are committed:

```bash
npm install github:thomaspcole/cassettecss
```

```js
import 'cassettecss/dist/cassettecss.css'
import CassetteCSS from 'cassettecss'   // or: import { Modal, Toast } from 'cassettecss'
```

## Fonts and icons

The stylesheet names its typefaces but doesn't bundle them, so load them yourself:

| Token | Typeface | Used for |
|---|---|---|
| `--display` | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) | Headings, body copy |
| `--mono` | [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) | Buttons, labels, inputs, tables: all the UI chrome |

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
```

Without them you get the fallbacks (`Helvetica Neue` / system sans, and `SF Mono` / `Menlo` / `Consolas`). It still works, it just looks less like a tape.

The examples in these docs use [Material Symbols](https://fonts.google.com/icons) for icons (`<span class="material-symbols-outlined">warning</span>`). That's optional; any icon set works.

```html
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet" />
```

## A starter page

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Side A</title>
    <!-- fonts from the section above -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/thomaspcole/cassettecss@latest/dist/cassettecss.css" />
  </head>
  <body>
    <main class="container section">
      <span class="label label-primary">Now playing</span>
      <h1>Hello, tape.</h1>
      <p class="lead">Warm paper. Hard edges. One orange.</p>
      <div class="flex-row">
        <button class="btn btn-primary">Play</button>
        <button class="btn">Rewind</button>
      </div>
    </main>
    <script type="module" src="https://cdn.jsdelivr.net/gh/thomaspcole/cassettecss@latest/dist/cassettecss.es.js"></script>
  </body>
</html>
```

## Dark mode

Dark mode is opt-in and toggled manually. It never follows the OS setting on its own. Set the attribute on `<html>` (or on any element, to theme just that part of the page):

```html
<html data-theme="dark">
```

To remember the visitor's choice without a flash of the wrong theme, read it before first paint:

```html
<head>
  <script>
    const t = localStorage.getItem('theme')
    if (t) document.documentElement.dataset.theme = t
  </script>
</head>
```

```js
// your toggle button
toggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = next
  localStorage.setItem('theme', next)
})
```

More in [Theming](theming.md).

## Next

- [Components](components.md): markup for everything
- [JavaScript](javascript.md): plugin API and events
- [Theming](theming.md): tokens, colours and dark mode
