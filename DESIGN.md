# Design guide

The short rulebook for berkonas.github.io. Read it before changing a page.
The goal is a site that looks like a person made it: real photos, plain
type, even spacing, and nothing added just to look "designed".

## Tokens (in `site.css :root`)

| Role | Token | Value |
| --- | --- | --- |
| Page background | `--paper` | `#f4f4f2` |
| Dark sections | `--stage` | `#080808` |
| Text | `--ink` / `--ink-2` / `--muted` | `#0a0a0a` / `#333` / `#666` |
| Lines | `--line` / `--line-strong` | ink at 10% / 20% |
| Accent | `--accent` (on dark), `--accent-ink` (on light) | `#e8304b` / `#b22234` |
| Radius | `--radius-sm` / `--radius` | 6px / 8px. Nothing rounder except round icons. |
| Spacing | 8px steps | 8, 16, 24, 32, 48, 64, 96 |

Red is for state only: links on hover, focus rings, the current page in the
nav. Never as a glow, a gradient or a decoration.

## Type

- Archivo for everything. Headlines are Archivo at the wide width, one weight
  (600), sentence case. No italic serif "accent word" in a headline.
- IBM Plex Mono only for data that really is tabular: dates, course codes,
  joint-angle readouts. Never for section labels.
- Section labels are small sans text in `--muted`, sentence case, normal
  letter spacing. No numbers ("01"), no dashes, no pills.

## Components

- Nav: a solid bar. The current page is shown with full-white text and a 2px
  underline. No lamp, glow, gliding pill or progress line.
- Buttons: flat fill (ink on light, white on dark) or a 1px outline. No
  gradients, sheen, halo or magnetic pull.
- Cards: white surface, 1px `--line` border, `--radius`, no shadow. Hover may
  darken the border; nothing follows the pointer.
- Photos: show them whole where they are the point (the home photo is never
  cropped). Plain caption under the photo, in sans.

## Never

Glows and coloured light blobs, grid-paper or dot backgrounds, glass blur,
film grain, faux "drawing sheet" title blocks (Sheet / Rev / Drawn by), a live
clock or status badge, a giant name wordmark in the footer, intro animations
that hold back the page, words that fade in one by one, invented numbers.

## Motion

Content may fade and rise 12px once as it enters the viewport. That's it.
Honour `prefers-reduced-motion`.
