<div align="center">
  <img src="src/logos/cassettecss-mark.svg" width="96" height="96" alt="CassetteCSS" />
  <h1>cassette<strong>css</strong></h1>
  <p>A brutalist UI framework with a hi-fi aesthetic.<br/>Warm paper tones, hard edges, and orange accent.</p>

  <img src="https://img.shields.io/badge/version-1.0-ff4a17?style=flat-square" alt="v1.0" />
  <img src="https://img.shields.io/badge/license-MIT-0c0c0b?style=flat-square" alt="MIT" />
  <img src="https://img.shields.io/badge/built%20with-Vite%20%2B%20Sass-646cff?style=flat-square" alt="Vite + Sass" />
</div>

---

## Installation

### CDN (recommended)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/thomaspcole/cassettecss@latest/dist/cassettecss.css" />
<script type="module" src="https://cdn.jsdelivr.net/gh/thomaspcole/cassettecss@latest/dist/cassettecss.es.js"></script>
```

### Download

Grab the compiled files from the [latest release](https://github.com/thomaspcole/cassettecss/releases/latest).

---

## What is this?

Saw [Disk Cutter](https://antimatter-studios.github.io/diskcutter/) on Reddit and immediately wanted it as a CSS theme. CassetteCSS is the result — a component library built around that aesthetic: cassette-tape warmth, brutalist structure, and a strictly mechanical type stack.

## Features

- **Warm palette** — bone, paper, and ink tokens with a single orange accent
- **Hard shadows** — offset box-shadows, no blurs, no border-radius
- **Mono-first** — JetBrains Mono for UI chrome, Space Grotesk for display
- **Dark mode** — manual toggle, opt-in only (no OS preference override)
- **JS plugins** — Accordion, Dropdown, Modal, Tabs, Toast, and CustomSelect with a consistent API
- **SCSS architecture** — tokens, reset, layout, grid, and components as separate partials

## Components

| Component | Class | Plugin |
|---|---|---|
| Buttons | `.btn` `.btn-primary` `.btn-static` | — |
| Cards | `.card` `.card-flush` | — |
| Alerts | `.alert` `.alert-error` | — |
| Labels | `.label` `.label-accent` | — |
| Accordion | `.accordion` `.accordion-flush` | `Accordion` |
| Dropdown | `.dropdown` `.dropdown-split` | `Dropdown` |
| Modal | `.modal` `.modal-sm` `.modal-lg` | `Modal` |
| Custom Select | `select[data-fw-component="custom-select"]` | `CustomSelect` |
| Tabs | `.tabs` `.tab-item` `.tab-panel` | `Tabs` |
| Toast | `.toast` `.toast-container` | `Toast` |
| Table | `.table` `.table-wrap` | — |
| Progress | `.progress` `.is-striped` `.is-indeterminate` | — |
| Spinner | `.spinner` `.spinner-bars` `.spinner-orbit` `.spinner-deck` | — |
| Placeholder | `.placeholder` `.placeholder-glow` `.placeholder-wave` | — |
| Breadcrumb | `.breadcrumb` `.breadcrumb-item` | — |
| Pagination | `.pagination` `.page-item` `.page-link` | — |
| List group | `.list-group` `.list-group-item` | — |
| Close button | `.btn-close` | — |
| Hazard | `.is-hazard` | — |

## Usage

```html
<!-- Link the compiled CSS -->
<link rel="stylesheet" href="dist/cassettecss.css" />

<!-- Or import in JS -->
<script type="module" src="dist/cassettecss.es.js"></script>
```

```html
<!-- Button -->
<button class="btn btn-primary">Deploy</button>

<!-- Custom Select -->
<select data-fw-component="custom-select" name="env">
  <option value="prod">Production</option>
  <option value="staging">Staging</option>
</select>

<!-- Accordion -->
<div data-fw-component="accordion" class="accordion-item">
  <h3 class="accordion-header">
    <button class="accordion-btn">Section title
      <span class="accordion-chevron material-symbols-outlined">expand_more</span>
    </button>
  </h3>
  <div class="accordion-body">Content goes here.</div>
</div>
```

## JS API

Every plugin auto-initialises on page load and shares the same static API:

```js
// Pick up new markup (safe to call again; existing instances are reused)
CassetteCSS.Modal.init()

// Get an instance, then tear it down (removes all listeners)
const modal = CassetteCSS.Modal.getInstance(el)
modal.destroy()
```

| Plugin | Methods | Events (bubble, prefixed `fw:`) |
|---|---|---|
| `Accordion` | `open()` `close()` `toggle()` | `accordion:open` `accordion:close` |
| `Dropdown` | `show()` `hide()` | `dropdown:show` `dropdown:hide` |
| `Modal` | `show()` `hide()` | `modal:show` `modal:hide` |
| `Tabs` | `show('#panel-id')` | `tabs:show` |
| `Toast` | `show()` `hide()` | `toast:show` `toast:hide` |
| `CustomSelect` | `open()` `close()` `getValue()` `setValue(v)` | `select:open` `select:close` `select:change` |

```js
document.addEventListener('fw:select:change', e => {
  console.log(e.detail.value, e.detail.text)
})
```

## Development

```bash
nix develop      # optional: Node 24 dev shell from flake.nix
npm install
npm run dev      # kitchen sink dev server
npm run build    # compile to dist/
```

## Stack

- [Vite](https://vitejs.dev/) — build tooling
- [Sass](https://sass-lang.com/) — SCSS compilation
- Inspiration: [Disk Cutter](https://antimatter-studios.github.io/diskcutter/) by Antimatter Studios

---

<div align="center">
  <sub>Built with <a href="https://claude.ai/code">Claude Code</a> · Sonnet 4.6</sub>
</div>
