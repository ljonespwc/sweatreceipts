---
version: alpha
name: SweatReceipts
description: Operational design system for SweatReceipts pages, blog templates, CTAs, and product surfaces.
colors:
  primary: "#ef3f3f"
  primary-hover: "#cf292f"
  primary-light: "#f9dedb"
  bg: "#fcf8f7"
  surface: "#f5efed"
  bg-dark: "#171313"
  surface-dark: "#211b1a"
  text: "#201817"
  text-muted: "#6a5a57"
  text-on-dark: "#f5f0ef"
  text-muted-on-dark: "#afa29f"
  border: "#e9ddda"
  border-dark: "#3a2f2d"
  sage: "#4f9467"
  sage-light: "#e5f4e8"
  gold-callout: "#f6e3bd"
  gold-callout-border: "#d9a23d"
typography:
  display:
    fontFamily: Bricolage Grotesque
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: 0
  body:
    fontFamily: Archivo
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0
  hand:
    fontFamily: Caveat
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: 0
rounded:
  sm: 4px
  md: 8px
  lg: 16px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
  5xl: 128px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.full}"
    padding: "12px 28px"
  callout-proof:
    backgroundColor: "{colors.gold-callout}"
    borderColor: "{colors.gold-callout-border}"
    rounded: "{rounded.md}"
  blog-cta:
    backgroundColor: "{colors.gold-callout}"
    borderColor: "{colors.gold-callout-border}"
    rounded: "{rounded.md}"
  card:
    backgroundColor: "{colors.bg}"
    borderColor: "{colors.border}"
    rounded: "{rounded.md}"
---

# SweatReceipts Design System

Use this file as the first practical design reference when building or editing SweatReceipts pages, blog templates, CTAs, cards, admin surfaces, or generated image prompts.

This is the operational layer. For deeper taste, audience, and anti-reference context, also read [.impeccable.md](.impeccable.md). For copy, read [docs/copywriting.md](docs/copywriting.md). For blog hero-image art direction, read [docs/blog-image-design-system.md](docs/blog-image-design-system.md) before writing prompts.

## Overview

SweatReceipts should feel **vital, sharp, and human**.

The product helps fitness coaches turn real client wins into proof. The design should make that promise visible: high contrast, warm energy, specific details, and polished output. It should feel professional enough that a coach thinks, "I want my marketing to look like this."

The visual language is light, warm, editorial, and energetic. It is not generic SaaS, bro fitness, corporate, or trendy startup glassmorphism.

## Colors

- **Coral primary** is for action and urgency: buttons, key links, small accents, hearts, and important active states.
- **Gold callout** is for proof, notes, quotes, article callouts, and CTA panels. Do not use coral-tinted panels for these unless Lance asks.
- **Warm mesh** is the default editorial/blog hero background. Use soft fade overlays when mesh transitions into a plain warm page background.
- **Blue, green, gold, and fresh mesh** can separate homepage sections, but do not let any page become a one-note palette.
- **Warm off-white** is the page base. Avoid pure white unless the existing component already relies on it.
- **Dark warm near-black** is for high-impact sections only.

Current implementation source: [src/app/globals.css](src/app/globals.css).

## Typography

- Use `font-display` for major headings and compact card headings.
- Use `font-body` for body copy, metadata, forms, and admin surfaces.
- Use `font-hand` sparingly for editorial labels such as "Must Read" or small brand moments.
- Keep letter spacing at `0`. Do not use negative tracking.
- Make page heroes bold and large. Keep card and panel headings tighter and smaller so they do not overpower their containers.

## Layout

- Default content width: `max-w-4xl` for article content and focused CTAs.
- Catalog/list width: `max-w-6xl`, with individual cards in `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.
- Use `rounded-[8px]` for cards, article images, callouts, and CTA panels unless an existing component requires something else.
- Avoid cards inside cards.
- Avoid horizontal rules as decoration. Prefer spacing, background transitions, or soft fades.
- On blog/article pages, hero mesh should begin at the top under the fixed nav and fade into the body.
- Mobile is the real design. Check 375px behavior before calling a page done.

## Elevation & Depth

- Use soft shadows only for tangible objects like cards and article images.
- Use Apple-style frosted glass only for product mockup placeholders, as documented in [.impeccable.md](.impeccable.md).
- Do not add decorative blobs, orbs, generic gradients, or floating abstract objects.

## Shapes

- Most UI surfaces use `8px` radius.
- Buttons use full pill radius.
- Larger decorative rounded corners are allowed for product mockup treatments only when already established.

## Components

### Primary Buttons

Use coral buttons with white text. Coral is the action color.

Good: `Join the first 100`, `Try the Client Win Interview`.

### Callouts And Blockquotes

Use the gold callout treatment:

- background: `oklch(94% 0.04 80)`
- border/accent: `oklch(75% 0.12 80)`
- text remains normal `text` / `text-muted`

Use this for article quotes, proof notes, bottom blog CTAs, and "this matters" moments.

### Blog CTAs

Blog CTAs should use the gold callout treatment with the fox image and a coral button. On catalog pages, constrain them so they read like a contained prompt, not a full-width page band.

### Article Cards

Article cards should stay simple: image, title, excerpt, metadata, likes. Do not add badges, extra controls, or decorative chrome unless Lance asks.

### Mesh Sections

Use mesh backgrounds for section identity, not decoration. When a mesh section touches a plain body section, use a soft gradient fade instead of a hard border.

### Blog Hero Images

Use [docs/blog-image-design-system.md](docs/blog-image-design-system.md) for the creative system, house styles, and prompt questions. Use [docs/blog-article-images.md](docs/blog-article-images.md) for dimensions, storage, upload, and CMS workflow.

## Do's and Don'ts

Do:

- Make proof feel physical: screenshots, cards, numbers, quotes, photos, concrete examples.
- Use coral for action and gold for proof/callout surfaces.
- Keep layouts warm, polished, and easy to scan.
- Reuse existing tokens and components before creating new patterns.
- Validate text wrapping and spacing on mobile and desktop.

Don't:

- Turn coral into a general panel background.
- Use blue SaaS gradients, purple startup gradients, bro-fitness neon, or stock-photo energy.
- Add decorative horizontal rules, blobs, or nested cards.
- Invent a new visual system for one page.
- Hide design decisions in clever abstractions a solo dev cannot quickly inspect.
