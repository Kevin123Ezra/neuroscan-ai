---
name: Clinical Ether
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c1c6d7'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8b90a0'
  outline-variant: '#414755'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e69'
  primary-container: '#4b8eff'
  on-primary-container: '#00285c'
  inverse-primary: '#005bc1'
  secondary: '#4edea3'
  on-secondary: '#003824'
  secondary-container: '#00a572'
  on-secondary-container: '#00311f'
  tertiary: '#ffb595'
  on-tertiary: '#571e00'
  tertiary-container: '#ef6719'
  on-tertiary-container: '#4c1a00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a41'
  on-primary-fixed-variant: '#004493'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffdbcc'
  tertiary-fixed-dim: '#ffb595'
  on-tertiary-fixed: '#351000'
  on-tertiary-fixed-variant: '#7c2e00'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  h1:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  h1-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-mono:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 24px
  gutter: 16px
  card-gap: 24px
---

## Brand & Style

This design system is engineered for high-stakes medical environments, blending the precision of clinical software with a sophisticated, glassmorphic aesthetic. The personality is authoritative, calm, and technologically advanced, designed to instill trust while reducing cognitive load during complex workflows.

The visual style utilizes **Glassmorphism** as a functional layering tool rather than just an ornament. Translucent surfaces allow for a sense of spatial awareness and depth, suggesting a "digital light-table" metaphor where data is illuminated from within. The emotional response should be one of "focused clarity"—an interface that feels both cutting-edge and medically reliable.

## Colors

The palette is anchored in a deep charcoal-to-black foundation to minimize eye strain in low-light clinical settings. 

- **Primary (Medical Blue):** Reserved for high-priority actions, active states, and essential data highlights. 
- **Secondary (Success Emerald):** Used specifically for positive health indicators, completed tasks, and stable vitals.
- **Background:** The absolute black (#0A0A0A) provides the necessary contrast for the glass layers to appear luminous.
- **Accents:** Use subtle blue "halos" (outer glows) to indicate focus or active monitoring states.

## Typography

This design system relies on **Inter** for its exceptional legibility and systematic feel. The type hierarchy emphasizes high contrast between headers and metadata.

- **Data Legibility:** For numerical values (vitals, lab results), utilize tabular numbers (`tnum`) to ensure alignment in lists.
- **Hierarchy:** Use `label-caps` for section headers and categorization to distinguish navigation from content.
- **Readability:** Maintain generous line heights for body text to ensure clinicians can scan information quickly without fatigue.

## Layout & Spacing

The layout follows a **Fluid Grid** model with a specific focus on "Workflow Pacing." Content is grouped into logical modules that guide the user through a step-by-step diagnostic or administrative process.

- **Desktop:** 12-column grid, 24px gutters, 40px side margins.
- **Tablet:** 8-column grid, 16px gutters, 24px side margins.
- **Mobile:** 4-column grid, 16px gutters, 16px side margins.
- **Rhythm:** Use an 8px base unit. Vertical rhythm should be strictly enforced to maintain a sense of professional order.

## Elevation & Depth

Depth is conveyed through transparency and blur rather than traditional drop shadows.

- **Surface 1 (Base):** Solid #0A0A0A background.
- **Surface 2 (Mid):** Glassmorphic panels with `backdrop-filter: blur(16px)` and a 1px solid border at 10% white opacity.
- **Surface 3 (High):** Active modals or tooltips with `backdrop-filter: blur(32px)` and a 1px white border at 20% opacity.
- **Luminance:** High-elevation elements may feature a subtle blue radial gradient (glow) positioned behind the glass panel to simulate an active internal light source.

## Shapes

The design system utilizes a distinct, generous corner radius to soften the clinical nature of the data and provide a modern, approachable feel.

- **Primary Cards:** 24px (rounded-xl) for main content containers.
- **Buttons & Inputs:** 12px (rounded-lg) to provide a comfortable touch target that remains cohesive with the card language.
- **Status Indicators:** Fully circular (pill-shaped) for tags and badges.

## Components

### Buttons
- **Primary:** Solid Medical Blue fill with a soft blue outer glow (8px blur). Text is white.
- **Secondary (Ghost):** 1px Medical Blue border, no fill. Text is Medical Blue.
- **Tertiary:** Transparent background, white text, subtle underline on hover.

### Cards
- All cards must use the glassmorphic treatment: 16px blur, 5% white fill, 10% white border.
- Headers within cards should be separated by a 1px divider (10% white).

### Input Fields
- Backgrounds are dark (black at 40% opacity) with a 1px white/10% border.
- On focus: Border changes to Medical Blue with a 4px blue outer glow.

### Chips & Badges
- Used for patient status (e.g., "Stable", "Critical"). 
- Success badges use a semi-transparent emerald fill (20% opacity) with solid emerald text.

### Progress Steppers
- Horizontal or vertical lines connecting nodes. Active nodes use the primary blue glow to signify the current stage in the clinical workflow.