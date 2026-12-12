# CassetteCSS — Claude Code Instructions

## Project overview

CassetteCSS is a brutalist UI framework with a cassette-tape aesthetic: warm paper tones, hard edges, no border-radius, and a single orange accent (`#ff4a17`). Built with Vite 8 + Dart Sass. Node comes from `flake.nix` (`nix develop`) — prefix commands with `nix develop -c` if `node` isn't on PATH.

## Commands

```bash
npm run dev      # kitchen sink dev server (src/index.html)
npm run build    # compile to dist/ — run after every change
npm run preview  # preview the built output
```

Always run `npm run build` automatically after making changes — do not ask for permission.

## Architecture

### SCSS

Entry point: `src/scss/cassettecss.scss` — imports all partials via `@use`.

```
src/scss/
  _variables.scss      # CSS custom properties, dark-mode mixin, and Sass maps:
                       #   $status-colors, $breakpoints, $container-max-widths
  _reset.scss
  _typography.scss
  _layout.scss         # containers generated from $breakpoints
  _grid.scss           # responsive 12-col grid via @for/@each loops
  _forms.scss          # inputs, custom-select, checkbox, radio, range
  _navbar.scss
  _footer.scss
  _utilities.scss
  components/
    _accordion.scss  _alerts.scss      _breadcrumb.scss  _buttons.scss
    _cards.scss      _close-button.scss _dropdown.scss   _hazard.scss
    _labels.scss     _list-group.scss  _modal.scss       _pagination.scss
    _placeholder.scss _progress.scss   _spinner.scss     _table.scss
    _tabs.scss       _toast.scss
```

### JavaScript

Entry: `src/js/cassettecss.js` — imports and inits all plugins.

```
src/js/
  cassettecss.js       # inits every plugin (or immediately if DOM already loaded)
  util.js              # $$() + Component base class
  plugins/
    accordion.js  custom-select.js  dropdown.js
    modal.js      tabs.js           toast.js
```

Every plugin extends `Component` (in `util.js`), which provides:
- `static init(selector)` — idempotent; reuses existing instances. `static getInstance(el)`.
- `listen(target, type, fn)` — use instead of `addEventListener` so `destroy()` cleans up (AbortController).
- `bindTriggers(type, fn)` — wires `[data-fw-toggle][data-fw-target="#id"]`.
- `emit(name, detail)` — dispatches a bubbling `fw:<name>` CustomEvent.
- Subclasses set `static key` (e.g. `'_fwModal'`) and `static selector`.

Listeners that only live while open (outside-click, Escape) use a per-open `AbortController` aborted in `hide()`/`close()`. Open/close verbs: Accordion and CustomSelect use `open()/close()`; Modal, Dropdown and Toast use `show()/hide()`.

## Design tokens

All tokens live in `_variables.scss` as CSS custom properties on `:root`. Dark mode overrides are in the `dark-tokens` mixin, applied via `[data-theme="dark"]`. **Never** use `prefers-color-scheme` — dark mode is manual-toggle only.

Key tokens:
- `--paper`, `--bone`, `--ink`, `--ink-2`, `--mute` — palette
- `--accent` — orange (`#ff4a17`)
- `--surface-inverse` / `--text-inverse` — pins elements (accordion open state, table header) to a fixed dark/light pair regardless of theme
- `--border` — `2px solid var(--ink)` — used everywhere, no blur, no radius
- `--select-arrow` — SVG data-URI, overridden in dark mode for correct color

## Conventions

- **No border-radius** anywhere — brutalist aesthetic
- **Hard shadows** — `box-shadow: 4px 4px 0 var(--ink)` pattern, no blur
- **BEM with SCSS nesting** — `.block { &-element { &:hover {} } }`
- **`@each` maps** for variants — derive from `$status-colors` in `_variables.scss` (via `map.remove`/`map.merge`) rather than declaring a new colour map
- **`@for` loops** for grid column classes
- **Sass modules only** — `@use 'sass:map'` / `'sass:list'` for `map.get()`, `list.nth()` etc.; global functions are deprecated
- Component partials `@use '../variables' as *` for the shared Sass maps
- **Plugin overlays hide themselves in CSS** — `[data-fw-component="dropdown"] .dropdown-menu`, `.modal-backdrop[data-fw-component]` and `.toast[data-fw-component]` default to `display: none`; the plugins toggle inline `display`. Static demos (no `data-fw-component`) stay visible.
- **Don't CSS-transform a masked element** — the reel spinner rotates *inside* its SVG mask (SMIL, see `reel()` in `_spinner.scss`); rotating the masked element itself flashed an unmasked frame in real (GPU-composited) browsers

## Dark mode

- Default is always light — `color-scheme: light` on `html` in `_reset.scss`
- Tokens derived from `--ink` (`--rule`, `--border`, `--shadow-*`) are declared on `:root, [data-theme]` so they recompute under a themed subtree
- Toggle writes `data-theme="dark"` to `document.documentElement`
- Anti-FOUC: inline `<script>` in `<head>` of `index.html` reads `localStorage` before first paint
- Dark token overrides in `@mixin dark-tokens` in `_variables.scss`

## Kitchen sink

`src/index.html` — single-page demo of every component. Add new components here when building them. The custom select uses `data-fw-component="custom-select"` on a native `<select>` element for progressive enhancement.

## Docs and README visuals

- `README.md` is the showcase; install/usage/API live in `docs/` (`getting-started.md`, `components.md`, `javascript.md`, `theming.md`). Update `docs/` when components or the plugin API change.
- `src/showcase.html` holds poster-style `.scene` sections built only from framework classes. The README images in `docs/assets/` are 2× element screenshots of each scene, in light and dark (`<id>-light.png` / `<id>-dark.png`; `themes.png` is a single image). The README swaps them with `<picture>` + `prefers-color-scheme`, which is fine here because it only follows GitHub's theme, not the framework's.
