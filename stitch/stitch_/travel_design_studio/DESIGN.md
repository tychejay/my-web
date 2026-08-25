---
name: Travel Design Studio
colors:
  surface: '#fdf8f5'
  surface-dim: '#ddd9d6'
  surface-bright: '#fdf8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3ef'
  surface-container: '#f2ede9'
  surface-container-high: '#ece7e4'
  surface-container-highest: '#e6e2de'
  on-surface: '#1c1b19'
  on-surface-variant: '#42474d'
  inverse-surface: '#32302e'
  inverse-on-surface: '#f4f0ec'
  outline: '#72787e'
  outline-variant: '#c2c7ce'
  surface-tint: '#3c6281'
  primary: '#3a5f7e'
  on-primary: '#ffffff'
  primary-container: '#537898'
  on-primary-container: '#fdfcff'
  inverse-primary: '#a5cbee'
  secondary: '#556067'
  on-secondary: '#ffffff'
  secondary-container: '#d9e4ec'
  on-secondary-container: '#5b666d'
  tertiary: '#5c5c58'
  on-tertiary: '#ffffff'
  tertiary-container: '#757571'
  on-tertiary-container: '#fefcf7'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cce5ff'
  primary-fixed-dim: '#a5cbee'
  on-primary-fixed: '#001d31'
  on-primary-fixed-variant: '#234a68'
  secondary-fixed: '#d9e4ec'
  secondary-fixed-dim: '#bdc8d0'
  on-secondary-fixed: '#131d23'
  on-secondary-fixed-variant: '#3e484f'
  tertiary-fixed: '#e4e2dd'
  tertiary-fixed-dim: '#c8c6c2'
  on-tertiary-fixed: '#1b1c19'
  on-tertiary-fixed-variant: '#474744'
  background: '#fdf8f5'
  on-background: '#1c1b19'
  surface-variant: '#e6e2de'
  paper-white: '#FBFAF7'
  ink-black: '#1D1C1A'
  sky-blue: '#6E93B4'
  wall-grey: '#F3F1EC'
  mist-blue: '#DCE7EF'
typography:
  headline-xl:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Source Serif 4
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Source Serif 4
    fontSize: 17px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Source Serif 4
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.1em
  quote:
    fontFamily: Source Serif 4
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.5'
  headline-xl-mobile:
    fontFamily: Montserrat
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1140px
  gutter: 24px
  margin-mobile: 20px
  section-gap: 120px
  stack-sm: 16px
  stack-md: 32px
---

## Brand & Style

The design system is built upon the concept of "The Designer's Atelier"—a space that feels curated, intellectual, and intentionally void of commercial noise. It reflects a travel agency that sells expertise rather than packages, emphasizing a personalized, human-centered itinerary service.

The visual direction leans heavily into **Editorial Minimalism** with **Tactile/Skeuomorphic** influences (Direction D). We evoke the feeling of a physical travel studio: white-washed walls, high-quality stationery, and the soft tactile quality of letterpress printing on premium paper.

**Design Pillars:**
- **Airy & Calm:** Extensive use of white space to simulate a "clear sunny day" and an uncluttered physical office.
- **Trustworthy & Literary:** High-contrast typography that mirrors prestige travel journals and academic archives.
- **Subtle Materiality:** Use of grain textures and "ink-on-paper" visual effects to ground the digital experience in the physical world.
- **Sophisticated Restraint:** Absence of "Call to Action" urgency. Interaction is invited through elegance rather than loud buttons.

## Colors

The palette is derived from the physical elements of a travel studio on a bright afternoon. 

- **Primary (Sky Blue):** Used as a "point" color for focus areas, icons, and meaningful highlights. It represents the clear sky.
- **Paper White:** The foundational background. It is slightly warm to mimic natural paper rather than a sterile digital white.
- **Ink Black:** Used for all primary communication. It isn't a pure black, but a deep charcoal that feels like dried ink.
- **Wall Grey & Mist Blue:** Secondary layers used for section backgrounds and subtle UI elevations.

**Implementation Note:** To achieve the "Paper Texture" (Direction D), apply a subtle noise SVG filter over the `paper-white` backgrounds. For underlines and accents, use `mist-blue` with a slight "hand-drawn" or variable stroke width.

## Typography

This system uses a **High-Contrast Pairing** (Direction C) to create a premium editorial feel.

- **Headlines (Montserrat):** A geometric, bold sans-serif that feels modern and architectural. It provides the "World Map" structure to the page.
- **Body & Labels (Source Serif 4):** A sophisticated, highly legible serif that evokes the feeling of a novel or a high-end travel magazine. The serif choice is critical for conveying the "Travel Designer" expertise.

**Formatting Rules:**
- **The "Story" Quote:** Use the `quote` style for the owner's personal narrative (" 뭐 이건 거…") to differentiate it from instructional text.
- **Serif Labels:** Use Source Serif for labels to maintain the literary tone even in functional UI elements.
- **Line Height:** Maintain generous line heights (1.6x for body) to ensure an "airy" feel.

## Layout & Spacing

The layout follows an **Editorial Fluid Grid**. It is designed to feel like a series of spreads in a physical book rather than a standard website.

- **Generous Margins:** Content is centered with significant horizontal margins to create a "gallery" effect.
- **Rhythm:** Vertical spacing between sections (`section-gap`) is intentionally large to encourage slow scrolling and deliberate reading (Direction B).
- **Responsive Behavior:** 
  - **Desktop:** 12-column grid, max-width 1140px.
  - **Tablet:** 8-column grid, fluid margins.
  - **Mobile:** Single column with 20px safe areas. Large headlines scale down using the `-mobile` tokens.

**The "Map" Interaction (Direction A):**
When implementing the map interface, the map should act as a background canvas or a full-width immersive section. UI elements should "float" on top of it with ample breathing room.

## Elevation & Depth

This design system avoids traditional drop shadows to maintain its "clean, white-toned" aesthetic. Instead, it uses **Tonal Layers** and **Letterpress Effects**.

- **Letterpress (Inset):** For input fields or the "Cloud Piece" logo, use a very subtle inner shadow (1px, 10% opacity) to make the element look like it was pressed into the paper.
- **Tonal Tiers:** Use `wall-grey` (#F3F1EC) as a background for sections that need to be distinct from the main `paper-white` canvas.
- **Glassmorphism (Light):** Use backdrop blurs (10px - 20px) on navigation bars or modal overlays, but keep the opacity very high (0.9) to maintain the "white wall" feeling without becoming too futuristic.
- **Outlines:** Use fine, 1px lines in `mist-blue` to define cards or sections, rather than shadows.

## Shapes

The shape language is **Soft (0.25rem)**. 

Since the brand is "Sophisticated" and "Professional," avoid large rounded corners that look overly playful. The 0.25rem radius provides a subtle hint of approachability while maintaining the crispness of a professional document or a printed map.

- **Buttons:** Small corner radius (4px) or Sharp (0px) for a more "architectural" look.
- **Cards:** Use `rounded-lg` (8px) for containers that hold "Itinerary Stories."
- **Maps:** Elements within the map interaction should follow the 4px rounding rule to keep the interface feeling precise.

## Components

- **Buttons:** Avoid solid fills where possible. Use "Ghost" buttons with `ink-black` borders or text-only buttons with a `mist-blue` underline. If a primary button is needed, use a solid `sky-blue` with white text, but no shadow.
- **Cards:** Cards should not have borders. Use the `wall-grey` background to define the card area. Typography within the card does the heavy lifting.
- **Input Fields:** Styled to look like a form on a physical clipboard. No borders except for a bottom-border in `ink-black`. When focused, the bottom border thickens or changes to `sky-blue`.
- **The "1% Consultation" Table:** Use a clean, minimal table with horizontal dividers only (no vertical lines). Use `label-caps` for headers.
- **Navigation:** A minimalist top-bar. It should be transparent, turning into a blurred `paper-white` background only upon scrolling.
- **Maps:** Maps should be customized using Mapbox or similar tools to remove all standard commercial labels. Only show topography and the "designed" travel routes in `sky-blue`.