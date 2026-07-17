---
name: Atmospheric Intelligence
colors:
  surface: '#f4faff'
  surface-dim: '#cfdce4'
  surface-bright: '#f4faff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#e9f6fd'
  surface-container: '#e3f0f8'
  surface-container-high: '#ddeaf2'
  surface-container-highest: '#d7e4ec'
  on-surface: '#111d23'
  on-surface-variant: '#42474f'
  inverse-surface: '#263238'
  inverse-on-surface: '#e6f3fb'
  outline: '#727780'
  outline-variant: '#c2c7d1'
  surface-tint: '#2d6197'
  primary: '#00355f'
  on-primary: '#ffffff'
  primary-container: '#0f4c81'
  on-primary-container: '#8ebdf9'
  inverse-primary: '#a0c9ff'
  secondary: '#466270'
  on-secondary: '#ffffff'
  secondary-container: '#c6e4f4'
  on-secondary-container: '#4a6774'
  tertiary: '#24363d'
  on-tertiary: '#ffffff'
  tertiary-container: '#3b4d54'
  on-tertiary-container: '#aabdc6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d2e4ff'
  primary-fixed-dim: '#a0c9ff'
  on-primary-fixed: '#001c37'
  on-primary-fixed-variant: '#07497d'
  secondary-fixed: '#c9e7f7'
  secondary-fixed-dim: '#adcbda'
  on-secondary-fixed: '#001f2a'
  on-secondary-fixed-variant: '#2e4b57'
  tertiary-fixed: '#d2e6ef'
  tertiary-fixed-dim: '#b6cad2'
  on-tertiary-fixed: '#0b1e24'
  on-tertiary-fixed-variant: '#374951'
  background: '#f4faff'
  on-background: '#111d23'
  surface-variant: '#d7e4ec'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 56px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style

The design system is engineered to convey authority, precision, and the vast scale of meteorological phenomena. Targeting DRRM (Disaster Risk Reduction and Management) practitioners, the visual language balances the urgency of disaster response with the scientific calm of data analysis. 

The style is **Modern Corporate with Glassmorphic accents**, utilizing high-clarity layouts, expansive whitespace to represent the atmosphere, and subtle translucent layers that mimic the overlapping tiers of the troposphere. The emotional response should be one of "Informed Readiness"—the user should feel they are accessing a high-level command center that is both technically sophisticated and human-centric.

## Colors

The palette is derived from the transition of weather states.
- **Primary (Stratosphere Blue):** A deep, authoritative navy used for headers, primary actions, and brand identification.
- **Secondary (Storm Slate):** A muted gray-blue used for secondary UI elements and grounding data visualizations.
- **Tertiary (Cirrus Cyan):** A very light, airy blue used for background washes and highlighting active states.
- **Neutral (Barometric Black):** A high-contrast charcoal for maximum legibility in typography.

Functional colors (Success, Warning, Danger) should be integrated using meteorological standards: Clear Sky Green, Storm Alert Orange, and Severe Weather Red.

## Typography

This design system utilizes a tiered typographic approach to ensure information hierarchy in complex datasets.
- **Headlines:** Hanken Grotesk provides a sharp, contemporary, and professional feel. Use tighter tracking for large displays.
- **Body:** Inter is the workhorse font, chosen for its exceptional legibility in dense training modules and reports.
- **Technical Labels:** JetBrains Mono is used for coordinates, timestamps, and data points, providing a "technical readout" aesthetic that distinguishes data from prose.

## Layout & Spacing

The layout follows a **12-column fluid grid** for desktop and a **4-column grid** for mobile. Spacing is based on an 8px base unit to ensure mathematical harmony.

- **Hero Sections:** Should utilize "Atmospheric Margins" (64px - 128px vertical padding) to allow imagery of weather patterns to breathe.
- **Content Density:** Maintain generous gutters (24px) to prevent data-heavy training modules from feeling overwhelming.
- **Responsive Behavior:** On tablet, the 12-column grid collapses to 8 columns, with cards reflowing from 3-per-row to 2-per-row.

## Elevation & Depth

Depth is conveyed through **Tonal Layers** and **Glassmorphism**, reflecting the transparent yet layered nature of the sky.

- **Level 0 (Surface):** Solid `#FFFFFF` or `#F5F7FA`.
- **Level 1 (Floating Cards):** Subtly elevated with a `0px 4px 20px rgba(15, 76, 129, 0.05)` shadow. Use a 1px border of `#E1E8ED`.
- **Level 2 (Overlays/Modals):** Glassmorphic effect using a 12px backdrop-blur and 80% opacity white fill. This creates a "heads-up display" (HUD) feel when viewing specific weather details or participant profiles.

## Shapes

The design system employs **Soft (0.25rem)** roundedness. This "Semi-Sharp" approach maintains the professional, institutional rigor required for DRRM while avoiding the harshness of 90-degree corners.

- **Interactive Elements:** Buttons and Inputs use a 4px (Soft) radius.
- **Feature Cards:** Use `rounded-lg` (8px) to create a gentle distinction from the background.
- **Status Pills:** Use a fully rounded (pill) shape to differentiate status indicators from functional buttons.

## Components

### Headers & Navigation
The header should be persistent and semi-transparent (Glassmorphic) with a thin bottom border. Use `label-caps` for navigation items to emphasize the professional nature of the program.

### Hero Sections
Incorporate high-resolution, atmospheric imagery (e.g., satellite views, cloud formations) with a Primary Color gradient overlay (20% opacity) to ensure text legibility. Headlines should be left-aligned for an editorial feel.

### Participant & Speaker Cards
Cards should feature a small, circular avatar and a structured layout using `label-caps` for the practitioner's role or organization. The background should be a clean white with a subtle `secondary_color` border.

### Sleek Gallery Layout
For weather visualizations or field photos, use a masonry or justified grid with minimal gutters (8px). Images should have a subtle zoom-on-hover effect to provide interactivity without visual clutter.

### Inputs & Selection
Checkboxes and radio buttons should use the `primary_color` for the selected state. Input fields must include a clear `label-caps` above the field and a `secondary_color` stroke that thickens on focus.