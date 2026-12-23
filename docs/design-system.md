---
name: "Maren Lind Monograph"
description: "An architectural, museum-catalogue design system for documentary wedding photography, pairing crisp zero-radius print mats with high-contrast serif titles and restrained neutral paper tones."
---

## Overview

Maren Lind Monograph is built for modern urban couples who value unposed, documentary wedding photography over posed studio templates. The visual language treats every photograph like an archival exhibition plate mounted on pale gallery paper, allowing natural skin tones, architectural shadows, and fabric textures to supply all chromatic warmth.

The aesthetic combines **Minimalism** and **Exhibition Catalogue** discipline: generous negative space, crisp 1px structural hairlines, zero-radius passe-partout print mats, and uppercase display serifs paired with quiet neo-grotesque body copy and monospace index codes.

## Colors

The interface rests on a pure white gallery ground (`surface`) and warm off-white passe-partout mat (`surface-mat`), anchored by deep charcoal ink (`primary` and `on-surface`). Warm bronze (`accent`) appears sparingly for active states and focal highlights, while functional status colors remain strictly reserved for form validation and system feedback.

- **Primary & Ink:** Deep charcoal `#0C0C0C` provides crisp editorial authority on white and warm-paper grounds without harsh pure-black halation.
- **Surfaces:** Pure white `#FFFFFF` ground, warm gallery mat `#F7F6F3` for mounted photographs, and `#F2F1EE` for subtle container bands.
- **Accent:** Muted bronze `#715A40` (with `#FFFFFF` on-accent) marks active navigation indicators and key interactive focus states.

```yaml
colors:
  surface: "#FFFFFF"
  on-surface: "#0C0C0C"
  surface-mat: "#F7F6F3"
  on-surface-mat: "#0C0C0C"
  surface-container: "#F2F1EE"
  on-surface-container: "#0C0C0C"
  on-surface-muted: "#5E5F5C"
  primary: "#0C0C0C"
  on-primary: "#FFFFFF"
  accent: "#715A40"
  on-accent: "#FFFFFF"
  outline: "#D9D6D0"
  outline-strong: "#0C0C0C"
  success: "#2D5A3C"
  on-success: "#FFFFFF"
  warning: "#7A5218"
  on-warning: "#FFFFFF"
  error: "#93000A"
  on-error: "#FFFFFF"
```

## Typography

Typography pairs **Newsreader**—a refined transitional serif used in uppercase or tight-leaded editorial statements—with **Instrument Sans** for calm, legible body copy and navigation, and **IBM Plex Mono** for archival plate numbers, dates, and venue coordinates.

```yaml
typography:
  display-lg:
    fontFamily: "Newsreader"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 62px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Newsreader"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Newsreader"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 46px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Newsreader"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Newsreader"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: 0.5px
  headline-md:
    fontFamily: "Newsreader"
    fontSize: 22px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0.25px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.8px
  mono-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.6px
```

## Layout & Spacing

Desktop screens use a structured asymmetric exhibition grid anchored by a slim full-height left publication spine (180px–220px) separated by a 1px vertical hairline rule, opening into an expansive main gallery canvas. A strict 8px base spacing scale (with 4px micro-steps) governs internal mat padding and section rhythm.

At mobile viewports (`<= 768px`), the vertical left spine collapses into a compact sticky top bar with the studio wordmark and clean menu trigger, while staggered multi-column gallery rows unwind into a rhythmic single-column stream.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
```

## Elevation & Depth

Hierarchy is established entirely through flat tonal contrast, generous paper margins, and 1px hairline rules (`outline` and `outline-strong`) rather than drop shadows or blurs. Photographs sit inside uniform passe-partout mats (`surface-mat`) with a slightly deeper lower margin for archival captions and dotted credit dividers. Do not use `backdrop-blur`, glassmorphism, or box shadows on cards or navigation.

## Shapes

All structural containers, buttons, form inputs, and photographic plates use crisp zero-radius (`0px`) corners to preserve the mounted archival print aesthetic.

```yaml
rounded:
  none: 0px
  DEFAULT: 0px
  sm: 0px
  md: 0px
  lg: 0px
```

## Motion & Micro-interaction

Motion is quiet and deliberate. Interactive states (link underlines, filter tabs, button inversions) respond within `150ms`, while subtle photographic scale transitions on hover ease smoothly over `400ms` without shifting surrounding layout geometry. Honour `prefers-reduced-motion` across all transitions.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  plate-hover:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  panel-reveal:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is calm, observational, and architectural—never promotional or overly sentimental. Avoid wedding clichés such as "capturing your special day", "timeless memories", or "elevate".

- **Capitalisation:** Display exhibition titles in uppercase serif with generous tracking; body copy and navigation in sentence or clean title case; archival metadata in uppercase monospace.
- **Button Labels:** Clear, understated verb phrases (`Request Availability`, `Read Story`, `View Series`, `Send Enquiry`)—never `Submit` or `Click Here`.
- **Numbers & Dates:** Format dates as `14 SEP 2026` or `Autumn 2026` and plate indices as `PLATE 01` / `SERIES 04`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
