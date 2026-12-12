# JavaScript

[← Docs](README.md)

Six components need a script: **Accordion**, **Dropdown**, **Modal**, **Tabs**, **Toast** and **CustomSelect**. Include `cassettecss.es.js` (or the UMD build) and they wire themselves up. Each one looks for a `data-fw-component` attribute, so markup alone is enough.

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/thomaspcole/cassettecss@latest/dist/cassettecss.es.js"></script>
```

## Shared API

Every plugin has the same static methods:

```js
const { Modal } = window.CassetteCSS     // or: import { Modal } from 'cassettecss'

Modal.init()            // pick up new markup; existing instances are reused
Modal.getInstance(el)   // → instance or null
instance.destroy()      // removes every listener the plugin added
```

`init()` runs automatically once the DOM is ready, including when the script loads late. Call it again after you inject new markup; it never double-binds.

Events are `CustomEvent`s named `fw:<plugin>:<action>`. They **bubble**, so you can listen in one place:

```js
document.addEventListener('fw:modal:show', (e) => console.log('opened', e.target.id))
```

## Plugins

| Plugin | Hook | Methods | Events |
|---|---|---|---|
| `Accordion` | `[data-fw-component="accordion"]` | `open()` `close()` `toggle()` | `fw:accordion:open` `fw:accordion:close` |
| `Dropdown` | `[data-fw-component="dropdown"]` | `show()` `hide()` | `fw:dropdown:show` `fw:dropdown:hide` |
| `Modal` | `[data-fw-component="modal"]` | `show()` `hide()` | `fw:modal:show` `fw:modal:hide` |
| `Tabs` | `[data-fw-component="tabs"]` | `show('#panel-id')` | `fw:tabs:show` (`detail.targetId`) |
| `Toast` | `[data-fw-component="toast"]` | `show()` `hide()` | `fw:toast:show` `fw:toast:hide` |
| `CustomSelect` | `select[data-fw-component="custom-select"]` | `open()` `close()` `getValue()` `setValue(v)` | `fw:select:open` `fw:select:close` `fw:select:change` (`detail.value`, `detail.text`) |

## Data attributes

| Attribute | On | Does |
|---|---|---|
| `data-fw-toggle="modal"` + `data-fw-target="#id"` | any button | Opens the modal with that id |
| `data-fw-dismiss="modal"` | inside a modal | Closes it |
| `data-fw-toggle="toast"` + `data-fw-target="#id"` | any button | Shows the toast with that id |
| `data-fw-dismiss="toast"` | inside a toast | Hides it |
| `data-fw-duration="4000"` | `.toast` | Auto-hide delay in ms; `0` keeps it until dismissed |
| `data-fw-accordion` | accordion wrapper | Only one item open at a time |
| `data-fw-open="true"` | `.accordion-item` | Starts open |
| `data-fw-content="#id"` | `.tabs` | Panel container (defaults to the next sibling) |
| `data-fw-target="#panel"` | `.tab-link` | Panel to show |

## Behaviour

- **Modal** closes on Escape, on a backdrop click, and on any `[data-fw-dismiss="modal"]`. It locks page scroll while open. To turn off Escape: `Modal.getInstance(el).options.keyboard = false`.
- **Dropdown** closes on an outside click, on Escape (focus returns to the toggle) and when an item is picked. It sets `aria-expanded` on the toggle.
- **Accordion** sets `aria-expanded` on its button. Inside `[data-fw-accordion]`, opening one item closes the others.
- **Toast** restarts its timer if you show it again while it's already visible.
- **CustomSelect** leaves the native `<select>` in the DOM, hidden, and keeps its value in sync, so forms submit normally and `change` events still fire. Keyboard: ↑ ↓ Home End to move, Enter/Space to pick, Escape or Tab to close, and type a letter to jump. `destroy()` puts the native select back.

## Range sliders

WebKit browsers can't style the filled part of a range track on their own, so the stylesheet reads a `--range-fill` variable. Keep it in sync with a few lines:

```js
document.querySelectorAll('input[type="range"]').forEach((r) => {
  const sync = () => r.style.setProperty('--range-fill', ((r.value - r.min) / (r.max - r.min)) * 100 + '%')
  r.addEventListener('input', sync)
  sync()
})
```

Firefox fills the track natively and ignores the variable.
