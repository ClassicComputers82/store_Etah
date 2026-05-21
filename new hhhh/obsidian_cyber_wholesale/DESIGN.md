---
name: Obsidian Cyber-Wholesale
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1b1b1b'
  surface-container: '#1f1f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#303030'
  outline: '#849495'
  outline-variant: '#3a494b'
  surface-tint: '#00dce6'
  primary: '#e3fdff'
  on-primary: '#00373a'
  primary-container: '#00f3ff'
  on-primary-container: '#006b71'
  inverse-primary: '#00696f'
  secondary: '#c6c6c6'
  on-secondary: '#2f3131'
  secondary-container: '#484949'
  on-secondary-container: '#b8b8b8'
  tertiary: '#f6f8ff'
  on-tertiary: '#2b3139'
  tertiary-container: '#d6dce6'
  on-tertiary-container: '#5a6169'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#6ff6ff'
  primary-fixed-dim: '#00dce6'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f53'
  secondary-fixed: '#e3e2e2'
  secondary-fixed-dim: '#c6c6c6'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#464747'
  tertiary-fixed: '#dde3ed'
  tertiary-fixed-dim: '#c1c7d1'
  on-tertiary-fixed: '#161c23'
  on-tertiary-fixed-variant: '#41474f'
  background: '#131313'
  on-background: '#e2e2e2'
  surface-variant: '#353535'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 40px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-spec:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  label-caps:
    fontFamily: Sora
    fontSize: 12px
    fontWeight: '700'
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
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
---

## Brand & Style
The design system is engineered to evoke the atmosphere of a high-end, 3D tech showroom. It targets wholesale buyers who value technical precision, reliability, and cutting-edge hardware. The aesthetic is a sophisticated blend of **Glassmorphism** and **Futuristic Minimalism**, utilizing deep blacks and structural grid patterns to create a sense of infinite digital space.

The emotional response should be one of "Technical Authority"—where the user feels they are interfacing with a premium terminal rather than a standard e-commerce site. The style leverages high-contrast neon accents against "Obsidian" surfaces to guide the eye toward specifications and high-performance metrics.

## Colors
The palette is rooted in a **True Black (#000000)** foundation to maximize the visual impact of OLED displays and "infinite depth" backgrounds. 

- **Primary (Neon Cyan):** Used exclusively for high-priority interactive elements, "on" states, and data highlights. It represents the "energy" of the system.
- **Secondary (Silver Metallic):** A neutral bridge used for secondary icons and borders to provide a premium, hardware-inspired feel.
- **Tertiary (Deep Blue):** The primary surface color for glass containers, providing just enough tint to distinguish layers from the pure black background.
- **Surface Glass:** A semi-transparent utility color for backdrop-blur effects.

## Typography
Typography in this design system emphasizes technical clarity. 

- **Sora** is the display typeface, chosen for its geometric, futuristic construction. It should be used for all headers and product titles.
- **Geist** provides a clean, neutral reading experience for long-form descriptions and wholesale terms.
- **JetBrains Mono** is reserved for technical specifications (RAM, CPU, SKU numbers) to mimic the precision of a developer's environment.

All caps should be applied sparingly to labels to maintain the "interface" aesthetic.

## Layout & Spacing
The layout follows a **Fluid Grid** model with high-margin "breathing room" to maintain a premium feel. 

- **Desktop:** 12-column grid with wide 64px outside margins. Content should be centered with a max-width of 1440px to ensure a "cinematic" display.
- **Tablet:** 8-column grid with 32px margins.
- **Mobile:** 4-column grid with 20px margins.

Spacing follows a strict 8px base unit. Large vertical gaps (80px+) are encouraged between product categories to reinforce the "showroom" concept. Grid patterns should be used as subtle background overlays to provide a structural, technical texture to the void.

## Elevation & Depth
Depth is created through **translucency** rather than traditional shadows. 

1.  **Level 0 (Floor):** Pure #000000 background with optional subtle 24px grid lines in #010409.
2.  **Level 1 (Surface):** Glassmorphic containers using a 20px - 40px backdrop blur and a 1px border. The border should have a linear gradient from Silver (#c0c0c0) at 30% opacity to Transparent.
3.  **Level 2 (Active/Hover):** Interactive elements gain a **Primary Neon Glow**. Instead of a shadow, use an `outer-glow` effect (box-shadow) with 0px offset, 15px blur, and the Primary Cyan at 0.4 opacity.

This stacking method ensures that the UI feels light and "holographic."

## Shapes
The shape language is **Soft-Tech**. Elements use a 4px (0.25rem) base radius to maintain a precise, engineered appearance without the harshness of 0px corners.

- **Standard Elements:** 4px radius.
- **Cards/Containers:** 8px (rounded-lg) to soften the glass edges.
- **System Accents:** Use 45-degree chamfered corners (clipped corners) on decorative elements or specialized specification badges to lean into the futuristic aesthetic.

## Components

### Buttons
Buttons are high-contrast. The **Primary Button** is a solid Neon Cyan block with black text. On hover, it triggers a 20px outer glow and a slight brightness increase. **Secondary Buttons** are transparent with a 1px Silver border that turns Cyan on hover.

### Glassmorphic Cards
Product cards utilize the "Surface Glass" variable. They must feature a 1px top-left highlight border to simulate light hitting a glass edge. Content inside should have ample padding (24px).

### Input Fields
Inputs are minimalist: a bottom-only border in Silver. When focused, the border transitions to Cyan, and a subtle "scanline" animation or a low-opacity Cyan glow appears behind the text. Use JetBrains Mono for input text.

### Navigation Bar
The nav bar is a fixed glass header at the top of the viewport. The active state indicator is a 2px Neon Cyan line positioned *above* the menu item, suggesting a ceiling-mounted holographic display.

### Technical Chips/Badges
Small, rectangular badges with monospaced text. Use a #010409 background with a Cyan border. These are used for "In Stock" indicators or performance tiers (e.g., "RTX 4090").

### Animated Indicators
Hover states on lists or navigation should utilize a "sliding glow" effect that follows the cursor, reinforcing the high-tech, responsive nature of the system.