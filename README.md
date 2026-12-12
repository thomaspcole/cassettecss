<div align="center">

<img src="docs/assets/cassette.svg" width="340" alt="A brutalist cassette tape with spinning reels" />

<h1>cassette<strong>css</strong></h1>

**Warm paper. Hard edges. One orange.**<br />
A brutalist UI kit that looks like it was printed on a tape J-card.

<img src="https://img.shields.io/badge/version-1.0-ff4a17?style=flat-square" alt="v1.0" />
<img src="https://img.shields.io/badge/css-7.6_kB_gzip-0c0c0b?style=flat-square" alt="7.6 kB gzipped CSS" />
<img src="https://img.shields.io/badge/dependencies-0-0c0c0b?style=flat-square" alt="Zero dependencies" />
<img src="https://img.shields.io/badge/border--radius-0px-0c0c0b?style=flat-square" alt="0px border-radius" />
<img src="https://img.shields.io/badge/license-MIT-0c0c0b?style=flat-square" alt="MIT" />

**[Get started](docs/getting-started.md)** · [Components](docs/components.md) · [JavaScript](docs/javascript.md) · [Theming](docs/theming.md)

</div>

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/hero-dark.png" />
  <img src="docs/assets/hero-light.png" alt="CassetteCSS hero: a huge cassettecss wordmark beside a raised card with spinning tape reels, progress meters and a Deploying button" />
</picture>

## Side A

### Track 01: Buttons & labels

Hard 4px shadows that lift on hover. Hazard stripes when it matters. Labels with nothing rounded about them.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/buttons-dark.png" />
  <img src="docs/assets/buttons-light.png" alt="Button variants, hazard-striped buttons, status labels and pagination" />
</picture>

### Track 02: Forms

Native inputs styled with no classes, square checkboxes and radios, colour-coded range sliders, and a keyboard-friendly custom select that progressively enhances a real `<select>`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/forms-dark.png" />
  <img src="docs/assets/forms-light.png" alt="Text inputs, an open custom select, checkboxes, radios and range sliders" />
</picture>

## Side B

### Track 01: Data

Tables with an always-dark header, inline progress meters, status labels, tabs and breadcrumbs.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/data-dark.png" />
  <img src="docs/assets/data-light.png" alt="A services status table with labels and uptime bars, under tabs and a breadcrumb" />
</picture>

### Track 02: Feedback

Alerts, toasts, striped and indeterminate progress bars, and spinners built from the logo reel, turning in hard mechanical steps.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/feedback-dark.png" />
  <img src="docs/assets/feedback-light.png" alt="Alerts in four colours, two toasts, five spinner styles and animated progress bars" />
</picture>

### Track 03: Overlays

Dropdowns and modals that close on Escape and outside clicks, with skeleton placeholders for everything still loading.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/overlays-dark.png" />
  <img src="docs/assets/overlays-light.png" alt="An open dropdown menu over skeleton cards, and a confirmation modal over a dimmed backdrop" />
</picture>

## Lights off

One attribute flips every token. Put it on `<html>`, or on any element to theme just that part of the page.

```html
<html data-theme="dark">
```

<img src="docs/assets/themes.png" alt="The same now-playing card rendered in the light theme and the dark theme side by side" />

## Liner notes

| Spec | Notes |
|---|---|
| **0px border-radius** | Not one rounded corner, anywhere. |
| **Hard shadows** | `4px 4px 0` offsets. No blur, ever. |
| **Mono-first** | JetBrains Mono for UI chrome, Space Grotesk for display. |
| **One accent** | `#ff4a17`, plus four status colours that all come from one Sass map. |
| **Tokens all the way down** | Every colour, size and timing is a CSS custom property you can override. |
| **Tiny, zero dependencies** | ~7.6 kB of gzipped CSS, ~3 kB of optional JS. |

### Track list

**18 components:** accordion · alerts · breadcrumb · buttons · cards · close button · dropdown · hazard stripe · labels · list group · modal · pagination · placeholder · progress · spinner · table · tabs · toast.
Plus forms, a 12-column grid, containers and typography.

**6 JS plugins**, all sharing one API: Accordion · Dropdown · Modal · Tabs · Toast · CustomSelect.

<div align="center">

### ▶ [Press play: read the docs](docs/README.md)

</div>

---

Saw [Disk Cutter](https://antimatter-studios.github.io/diskcutter/) on Reddit and immediately wanted it as a CSS theme. CassetteCSS is the result. Built with [Vite](https://vite.dev/) and [Sass](https://sass-lang.com/), released under the MIT licence.

<div align="center">
  <sub>Built with <a href="https://claude.ai/code">Claude Code</a> · Sonnet 4.6</sub>
</div>
