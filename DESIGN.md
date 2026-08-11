---
name: Nomatic AI Design System
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#44474d'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#74777d'
  outline-variant: '#c4c6cd'
  surface-tint: '#4e5f78'
  primary: '#000511'
  on-primary: '#ffffff'
  primary-container: '#0c1f35'
  on-primary-container: '#7687a2'
  inverse-primary: '#b6c8e5'
  secondary: '#216962'
  on-secondary: '#ffffff'
  secondary-container: '#a8ede3'
  on-secondary-container: '#266d66'
  tertiary: '#000605'
  on-tertiary: '#ffffff'
  tertiary-container: '#16201f'
  on-tertiary-container: '#7d8886'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d3e3ff'
  primary-fixed-dim: '#b6c8e5'
  on-primary-fixed: '#091c32'
  on-primary-fixed-variant: '#364860'
  secondary-fixed: '#abefe6'
  secondary-fixed-dim: '#8fd3ca'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#00504a'
  tertiary-fixed: '#d9e5e2'
  tertiary-fixed-dim: '#bdc9c6'
  on-tertiary-fixed: '#131e1c'
  on-tertiary-fixed-variant: '#3e4947'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 72px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-xl:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  grid-columns: '12'
  gutter: 24px
  margin-desktop: 80px
  margin-mobile: 20px
  unit-xs: 4px
  unit-sm: 8px
  unit-md: 16px
  unit-lg: 24px
  unit-xl: 48px
---

## Brand & Style

The design system is engineered to project a synthesis of high-end technical precision and creative intelligence. It bridges the gap between deep-tech reliability and boutique agency sophistication. The aesthetic is heavily influenced by the "Linear" and "Vercel" movements—characterized by expansive white space, crisp hairline borders, and purposeful motion.

The brand personality is **Credible, Technical, and Visionary**. It targets enterprises and high-growth startups that require digital marketing solutions with a high-degree of technological sophistication. The visual language uses a light-mode default to emphasize clarity and cleanliness, while utilizing dark sections to denote premium depth and technical focus.

## Colors

This design system utilizes a high-contrast palette anchored by **Brand Navy (#0C1F35)** for authority and **Mint Accent (#8ED2C9)** for technical vibrancy. 

- **Primary Background:** Absolute White (#FFFFFF) serves as the primary canvas to maximize perceived space and clarity.
- **Section Rhythm:** A Light Mint Tint (#EAF6F3) is used as a secondary background to subtly delineate different content blocks without the weight of heavy borders.
- **Accents & Interactions:** The Mint Accent is reserved for critical paths: Call-to-Actions (CTAs), progress indicators, and active UI states.
- **Typography & Iconography:** Brand Navy is the exclusive color for text and icons in light mode to ensure maximum legibility and professional tone.
- **Dark Mode Strategy:** Reserved for high-impact sections or developer-centric features. The background shifts to Brand Navy, with the Mint Accent maintained for consistency and Mint/White text for contrast.

## Typography

The typography strategy leverages **Geist** for its technical, mono-inspired geometric precision in headlines and **Inter** for its unparalleled readability in body copy. 

Headlines should be set with tight letter spacing and aggressive line heights to create a "locked-in" professional look. Use **Geist** for all UI labels and buttons to maintain the technical agency feel. For mobile, headline sizes are scaled down slightly to ensure impact without compromising horizontal real estate. All typography in light mode must be set in Brand Navy (#0C1F35) to maintain the strict color system.

## Layout & Spacing

This design system uses a **Fluid Grid** model based on a 12-column architecture. The spacing rhythm is derived from an 8px base unit, ensuring mathematical harmony across all layouts.

- **Desktop:** 12 columns with 24px gutters and wide 80px side margins to create a focused, premium reading experience.
- **Tablet:** 8 columns with 16px gutters and 40px margins.
- **Mobile:** 4 columns with 16px gutters and 20px margins.

Vertical rhythm is established through significant white space between sections (96px to 160px) to prevent visual clutter and emphasize the agency's high-end positioning.

## Elevation & Depth

Visual hierarchy is achieved through a combination of **Tonal Layers** and **Ambient Shadows**. 

1. **Surfaces:** Use absolute white cards on the light mint background to create a tiered hierarchy.
2. **Shadows:** Shadows are extra-diffused and tinted with the Brand Navy color to feel integrated rather than "pasted on." The standard surface shadow is: `0 4px 20px rgba(12,31,53,0.06)`.
3. **Outlines:** Use subtle 1px borders in #EAF6F3 or a 5% opacity version of Brand Navy for interactive elements like input fields or table rows to maintain a technical "blueprint" feel without excessive weight.
4. **Active Depth:** On hover, cards should slightly lift (increase shadow spread) and use a subtle Y-axis translation for a physics-based response.

## Shapes

The shape language is **Soft (Level 1)**. This subtle rounding (4px - 8px) softens the "brutalist" technical edges just enough to feel modern and premium, while remaining far more structured than consumer-grade "bubbly" designs.

- **Standard Elements (Buttons, Inputs):** 4px (0.25rem).
- **Large Elements (Cards, Containers):** 8px (0.5rem).
- **Interactive Triggers:** Maintain consistent 4px rounding to emphasize a precise, tool-like interface.

## Components

### Buttons
- **Primary:** Brand Navy background with Mint or White text. 4px roundedness.
- **Secondary:** Mint Accent background with Brand Navy text.
- **Ghost:** Transparent background with Brand Navy border (1px) and text.
- **Motion:** Physics-based scaling (0.98 on press) and smooth color transitions (200ms cubic-bezier).

### Cards
- **Feature Cards:** White background, soft navy shadow, 8px rounded corners.
- **Section Cards:** Light Mint background with no shadow for secondary information.

### Inputs & Forms
- **Fields:** White background with a 1px Brand Navy border at 10% opacity. 4px roundedness.
- **Focus State:** 1px Mint Accent border with a soft Mint outer glow.

### Chips & Badges
- **Status:** Small Geist-font labels with Light Mint backgrounds and Navy text. Use for technical tags or categories.

### Motion Details
- All transitions must use "Natural Easing" (e.g., `cubic-bezier(0.4, 0, 0.2, 1)`). Avoid linear animations. Focus on subtle entrance fades and X/Y translations that mimic the physics of weight.