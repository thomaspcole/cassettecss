# Components

[← Docs](README.md)

Every snippet here is lifted from the kitchen sink (`src/index.html`). Run `npm run dev` to see them all live, in both themes.

**Contents:**
[Layout](#layout) · [Typography](#typography) · [Buttons](#buttons) · [Labels](#labels) · [Cards](#cards) · [Alerts](#alerts) · [Hazard stripe](#hazard-stripe) · [Forms](#forms) · [Progress](#progress) · [Table](#table) · [Breadcrumb](#breadcrumb) · [Pagination](#pagination) · [Tabs](#tabs) · [Accordion](#accordion) · [Dropdown](#dropdown) · [Modal](#modal) · [Toast](#toast) · [Spinner](#spinner) · [List group](#list-group) · [Close button](#close-button) · [Placeholder](#placeholder)

Colour variants follow one scheme everywhere: **primary**, **success**, **warning**, **danger**, **info**. Alerts call danger `error`; labels and spinners call primary `accent`.

---

## Layout

**Containers:** `.container` steps through fixed widths (540 / 720 / 960 / 1140 / 1320 px at `sm` 576, `md` 768, `lg` 992, `xl` 1200, `xxl` 1400). `.container-fluid` is always full width, and `.container-{bp}` stays fluid until that breakpoint.

**Grid:** a 12-column CSS grid. Columns stack (span 12) until their breakpoint.

```html
<div class="row g-4">
  <div class="col-md-6 col-lg-4">…</div>
  <div class="col-md-6 col-lg-4">…</div>
  <div class="col-md-12 col-lg-4">…</div>
</div>
```

| Class | |
|---|---|
| `.row` | 12-column grid, `--space-5` gutter |
| `.col`, `.col-{1-12}` | Span n columns at every size |
| `.col-{sm\|md\|lg\|xl\|xxl}-{1-12}` | Span n columns from that breakpoint up |
| `.g-0` `.g-3` `.g-4` `.g-6` `.g-7` `.g-8` | Gutter = that spacing token |

**Helpers:** `.stack` / `.stack-sm` (vertical flex with a gap), `.flex-row` / `.flex-row-start` (wrapping row), `.section` (padded block with a top rule), `.field` (label + input stack).

## Typography

`h1`–`h6` run from `--text-5xl` down to `--text-lg`. Body copy is `--mute` with loose leading.

```html
<p class="lead">Lead paragraph for intro copy.</p>

<blockquote class="blockquote">
  It's not a mixtape, it's a statement.
  <footer class="blockquote-footer">Side A liner notes</footer>
</blockquote>

<p>Inline: <code>const x = 42</code> <kbd>Ctrl</kbd> + <kbd>K</kbd> <samp>200 OK</samp> <mark>highlight</mark> <abbr title="Cascading Style Sheets">CSS</abbr></p>
```

## Buttons

Hard 4px shadow that lifts on hover. Works on `<button>` and `<a>`.

```html
<button class="btn">Default</button>
<button class="btn btn-primary">Primary</button>
<button class="btn btn-danger">Danger</button>
<button class="btn btn-success">Success</button>
<button class="btn btn-warning">Warning</button>
<button class="btn btn-info">Info</button>
```

| Modifier | |
|---|---|
| `.btn-primary` | Filled orange; inverts on hover |
| `.btn-danger` `.btn-success` `.btn-warning` `.btn-info` | Coloured text; fills on hover |
| `.btn-static` | No shadow or lift; fills with colour on hover |
| `.is-hazard` | Hazard stripe across the top |

## Labels

```html
<span class="label">Idle</span>
<span class="label label-accent">New</span>
<span class="label label-success">Healthy</span>
<span class="label label-warning">Degraded</span>
<span class="label label-danger">Down</span>
<span class="label label-info">Beta</span>
```

## Cards

```html
<div class="card">
  <h5>Basic card</h5>
  <p>Bone background, bordered, flat.</p>
</div>

<div class="card is-raised">…</div>        <!-- hard shadow -->
<div class="card is-hazard">…</div>        <!-- hazard stripe -->

<div class="card card-flush">               <!-- edge-to-edge media -->
  <img class="card-img" src="cover.jpg" alt="" />
  <div class="card-body"><h5>Card with image</h5><p>…</p></div>
  <div class="card-footer">
    <button class="btn btn-primary btn-static">Action</button>
  </div>
</div>
```

## Alerts

```html
<div class="alert alert-warning">
  <span class="material-symbols-outlined alert-icon">warning</span>
  <div><strong>Warning:</strong> Proceed with caution.</div>
</div>
```

Variants: `.alert-default` `.alert-primary` `.alert-success` `.alert-warning` `.alert-error` `.alert-info`. Add `.is-raised` for a shadow or `.is-hazard` for the stripe. `<strong>` and `.alert-icon` take the alert's colour.

## Hazard stripe

`.is-hazard` adds an 8px orange-and-ink stripe to the top edge of `.btn`, `.card` and `.alert`, with padding adjusted to fit. The rule under the stripe matches the component's variant colour.

## Forms

Native `input`, `select` and `textarea` are styled with no classes needed.

```html
<div class="field">
  <label>Username</label>
  <input type="text" placeholder="e.g. thomas_cole" />
</div>

<label class="check-label"><input type="checkbox" checked /> Enable notifications</label>
<label class="check-label"><input type="radio" name="env" checked /> Production</label>

<input type="range" class="range-primary" min="0" max="100" value="75" />
```

- **Checkboxes and radios** are square, as you'd expect.
- **Range** variants: `.range-primary` `.range-success` `.range-warning` `.range-danger` `.range-info` `.range-disabled`. WebKit needs a small script to fill the track; see [JavaScript → Range sliders](javascript.md#range-sliders).
- **Custom select** progressively enhances a native `<select>` into a styled, keyboard-friendly listbox:

```html
<select data-fw-component="custom-select" name="target">
  <option value="">Choose a target…</option>
  <option value="prod">Production</option>
  <option value="dr" disabled>DR (disabled)</option>
</select>
```

## Progress

Set the value with `--progress-value`.

```html
<div class="progress progress-primary" style="--progress-value: 65%">
  <div class="progress-fill"></div>
</div>
```

Variants: `.progress-primary` `.progress-success` `.progress-warning` `.progress-danger` `.progress-info` `.progress-disabled`. States: `.is-striped` (marching stripes), `.is-indeterminate` (sliding bar), or both together.

To lay out a labelled row of meters, use `.meter-row` › `.meter-name` + `.progress` + `.meter-val`.

## Table

```html
<div class="table-wrap">
  <table class="table">
    <thead><tr><th>Service</th><th>Status</th><th>Uptime</th></tr></thead>
    <tbody>
      <tr>
        <td class="td-name">api-gateway</td>
        <td><span class="label label-success">Healthy</span></td>
        <td>
          <div class="table-progress">
            <div class="progress progress-success" style="--progress-value: 99.9%"><div class="progress-fill"></div></div>
            <span class="table-progress-val">99.9%</span>
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

The header is always dark (`--surface-inverse`). `.table-wrap` adds the border and horizontal scroll. Cell helpers: `.td-name` (bold), `.td-dim`, `.td-meta`.

## Breadcrumb

```html
<ol class="breadcrumb">
  <li class="breadcrumb-item"><a href="#">Home</a></li>
  <li class="breadcrumb-item"><a href="#">Projects</a></li>
  <li class="breadcrumb-item is-active">api-gateway</li>
</ol>
```

## Pagination

```html
<ul class="pagination">
  <li class="page-item is-disabled"><a class="page-link" href="#">‹</a></li>
  <li class="page-item"><a class="page-link" href="#">1</a></li>
  <li class="page-item is-active"><a class="page-link" href="#">2</a></li>
  <li class="page-item is-disabled"><span class="page-link">…</span></li>
  <li class="page-item"><a class="page-link" href="#">›</a></li>
</ul>
```

## Tabs

*Needs JS.*

```html
<ul class="tabs" data-fw-component="tabs" data-fw-content="#tab-panels">
  <li class="tab-item is-active"><a class="tab-link" href="#" data-fw-target="#overview">Overview</a></li>
  <li class="tab-item"><a class="tab-link" href="#" data-fw-target="#logs">Logs</a></li>
  <li class="tab-item is-disabled"><a class="tab-link" href="#">Config</a></li>
</ul>
<div class="tab-content" id="tab-panels">
  <div class="tab-panel is-active" id="overview">…</div>
  <div class="tab-panel" id="logs">…</div>
</div>
```

## Accordion

*Needs JS.* Wrap the items in `data-fw-accordion` to keep only one open at a time.

```html
<div class="accordion" data-fw-accordion>
  <div class="accordion-item" data-fw-component="accordion" data-fw-open="true">
    <h3 class="accordion-header">
      <button class="accordion-btn">
        Section title
        <span class="material-symbols-outlined accordion-chevron">expand_more</span>
      </button>
    </h3>
    <div class="accordion-body">Content goes here.</div>
  </div>
  <!-- more .accordion-item -->
</div>
```

`.accordion-flush` drops the outer border.

## Dropdown

*Needs JS.* The menu must start hidden with `style="display: none"`.

```html
<div class="dropdown" data-fw-component="dropdown">
  <button class="btn dropdown-toggle">
    Options <span class="material-symbols-outlined dropdown-chevron">expand_more</span>
  </button>
  <ul class="dropdown-menu" style="display: none">
    <li><span class="dropdown-header">Section</span></li>
    <li><a href="#" class="dropdown-item">Edit</a></li>
    <li><a href="#" class="dropdown-item is-active">Active</a></li>
    <hr class="dropdown-divider" />
    <li><a href="#" class="dropdown-item is-disabled">Disabled</a></li>
  </ul>
</div>
```

| Modifier | |
|---|---|
| `.dropdown-menu.align-end` | Right-align the menu |
| `.dropdown.is-flat` | No shadows |
| `.dropdown-split` | Split button: an action plus a `.dropdown-toggle-split` caret |

## Modal

*Needs JS.* The backdrop must start hidden with `style="display: none"`.

```html
<button class="btn btn-primary" data-fw-toggle="modal" data-fw-target="#confirm">Deploy</button>

<div class="modal-backdrop" id="confirm" data-fw-component="modal" style="display: none">
  <div class="modal">
    <div class="modal-header">
      <span class="modal-title">Confirm deployment</span>
      <button class="modal-close" data-fw-dismiss="modal" aria-label="Close">
        <span class="material-symbols-outlined">close</span>
      </button>
    </div>
    <div class="modal-body"><p>Roll out v2.4.1 to production?</p></div>
    <div class="modal-footer">
      <button class="btn btn-static" data-fw-dismiss="modal">Cancel</button>
      <button class="btn btn-primary">Deploy now</button>
    </div>
  </div>
</div>
```

Sizes: `.modal-sm` (360px), default (520px), `.modal-lg` (720px).

## Toast

*Needs JS.* Toasts sit inside a fixed `.toast-container` and start hidden with `style="display: none"`.

```html
<button class="btn" data-fw-toggle="toast" data-fw-target="#saved">Save</button>

<div class="toast-container toast-top-right">
  <div class="toast toast-success" id="saved" data-fw-component="toast" data-fw-duration="4000" style="display: none">
    <span class="material-symbols-outlined toast-icon">check_circle</span>
    <div class="toast-body"><span class="toast-title">Saved</span>Your mix is safe.</div>
    <button class="btn-close" data-fw-dismiss="toast" aria-label="Close">×</button>
  </div>
</div>
```

Positions: `.toast-top-right` `.toast-top-left` `.toast-bottom-right` `.toast-bottom-left`. Variants: `.toast-primary` `.toast-success` `.toast-warning` `.toast-danger` `.toast-info`.

## Spinner

The CassetteCSS reel, turning in hard mechanical steps.

```html
<div class="spinner" role="status" aria-label="Loading"></div>
<div class="spinner spinner-bars"><span></span><span></span><span></span><span></span></div>
<div class="spinner spinner-orbit"></div>
<div class="spinner spinner-deck"><span></span><span></span></div>   <!-- reel-to-reel -->
```

Sizes: `.spinner-sm` (16px), default (24px), `.spinner-lg` (40px), or set `--spinner-size` to anything. Colours: `.spinner-accent` `.spinner-success` `.spinner-warning` `.spinner-danger` `.spinner-info` `.spinner-invert`.

## List group

```html
<div class="list-group">
  <a href="#" class="list-group-item">Overview</a>
  <a href="#" class="list-group-item is-active">Deployments</a>
  <a href="#" class="list-group-item is-disabled">Billing</a>
</div>
```

Use `<ul>`/`<li>` for a static list. `<a>` and `<button>` items get hover states.

## Close button

```html
<button class="btn-close" aria-label="Close">
  <span class="material-symbols-outlined">close</span>
</button>
```

Sizes: `.btn-close-sm` (20px), default (28px), `.btn-close-lg` (36px).

## Placeholder

Skeleton blocks for loading states. Size them with the column classes: `.col-6` is half the width of the container, `.col-12` the full width.

```html
<div class="card placeholder-glow">
  <span class="placeholder col-6 placeholder-lg" style="display: block"></span>
  <span class="placeholder col-12" style="display: block"></span>
  <span class="placeholder col-9" style="display: block"></span>
</div>
```

Animations: `.placeholder-glow` (pulse) or `.placeholder-wave` (shimmer) on a parent. Heights: `.placeholder-xs` `.placeholder-sm` `.placeholder-lg` `.placeholder-xl`.
