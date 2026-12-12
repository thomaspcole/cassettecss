# Theming

[← Docs](README.md)

Every colour, size and timing is a CSS custom property on `:root`. To restyle, override the tokens after the stylesheet loads. No build step is needed.

```css
:root {
  --accent: #00b894;     /* swap the orange */
  --line: 3px;           /* chunkier borders everywhere */
}
```

## Tokens

### Palette

| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | `#faf8f1` | `#111009` | Page background |
| `--bone` | `#f1ede2` | `#1c1a16` | Cards, raised surfaces |
| `--sidebar-bg` | `#ebe6d8` | `#201e1a` | Inputs, hover fills, footers |
| `--cell-bg` | `#d6d0c0` | `#2a2824` | Placeholders |
| `--ink` | `#0c0c0b` | `#ede8db` | Text, borders, shadows |
| `--ink-2` | `#2a2823` | `#c8c2b4` | Secondary ink |
| `--mute` | `#8a857a` | `#7a7570` | Body copy, captions |
| `--disabled` | `#aaa6a0` | `#4a4742` | Disabled controls |
| `--accent` | `#ff4a17` | — | The orange. Primary actions, links |
| `--on-accent` | `#ffffff` | — | Text on filled colour |
| `--surface-inverse` / `--text-inverse` | `#0c0c0b` / `#ffffff` | `#0c0c0b` / `#ede8db` | Always-dark surfaces (table header, open accordion) |

### Status

| Token | Light | Dark | Variant names |
|---|---|---|---|
| `--accent` | `#ff4a17` | — | `primary` (`accent` on labels and spinners) |
| `--ok` | `#4b8a3a` | `#5caa3e` | `success` |
| `--warn` | `#b88a1a` | `#cc9e20` | `warning` |
| `--hazard` | `#e5151b` | — | `danger` (`error` on alerts) |
| `--accent-2` | `#1f6feb` | `#4d9ef5` | `info` |
| `--warn-bg` | `#fff5d6` | `#1f1708` | `<mark>` highlight |

### Shape and type

| Token | Default | |
|---|---|---|
| `--line` | `2px` | Stroke width for every border |
| `--border` | `var(--line) solid var(--ink)` | The border shorthand components use |
| `--shadow-md` / `--shadow-lg` | `4px 4px 0` / `8px 8px 0` `var(--ink)` | Hard offset shadows, never blurred |
| `--display` / `--mono` | Space Grotesk / JetBrains Mono | Font stacks |
| `--text-xs` … `--text-5xl` | `0.6875rem` … `4rem` | Type scale |
| `--space-1` … `--space-10` | `4px` … `128px` | Spacing scale (8-pt) |
| `--tracking-tight` … `--tracking-widest` | `-0.04em` … `0.25em` | Letter-spacing |
| `--ease`, `--duration-fast`, `--duration-base` | `cubic-bezier(.2,0,0,1)`, `100ms`, `180ms` | Motion |
| `--container-padding`, `--navbar-h`, `--sidenav-w` | `24px`, `54px`, `180px` | Layout |

## Dark mode

Add `data-theme="dark"` to `<html>`, or to any element to theme just that part of the page:

```html
<section data-theme="dark">
  <div class="card is-raised">This card is dark, wherever it lives.</div>
</section>
```

The derived tokens (`--border`, `--shadow-*`) are recomputed inside a themed element, so borders and shadows flip along with everything else.

Dark mode never switches on automatically from `prefers-color-scheme`; the visitor chooses. See [Getting started](getting-started.md#dark-mode) for a toggle that remembers the choice.

To change the dark palette, override the tokens under the same selector:

```css
[data-theme="dark"] {
  --paper: #000;
  --ink: #fff;
}
```

## Building from source

The SCSS lives in `src/scss/`. Variant colours come from one Sass map, `$status-colors` in `_variables.scss`, and breakpoints come from `$breakpoints`. Change them there and every button, alert, label, progress bar, toast, spinner and grid class follows.

```bash
npm install
npm run dev     # kitchen sink at http://localhost:5173/
npm run build   # → dist/
```
