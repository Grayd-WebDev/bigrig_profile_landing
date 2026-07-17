# Design System

## Palette
- `--color-primary`: `#0E1E38` (Deep Slate Navy)
- `--color-secondary`: `#00A8FF` (Vibrant Cyan / Ice-Blue)
- `--color-tertiary`: `#F4F7FB` (Light Ice-Blue Background)
- `--color-border`: `#E2E8F0` (Thin borders)
- `--color-neutral`: `#FFFFFF` (White canvas)
- `--color-overlay`: `rgba(14, 30, 56, 0.75)` (Deep navy sheer dark overlay with ice-blue tint)

## Typography
- Display Font: System Sans-Serif or premium high-contrast sans display (e.g. Satoshi or system sans)
- Body Font: System Sans-Serif (clean, highly readable, utility-focused)
- Mono Font: System Monospace (for minor indicators)
- Scale:
  - H1 Hero: `text-6xl md:text-8xl` (Large, bold, high-contrast, letter-spacing: `-0.03em`)
  - Section Headlines: `text-4xl md:text-6xl` (Slate Navy, tracking: `-0.02em`, leading: `none`)
  - Subtext/Body: `text-lg` (Slate Navy or muted slate, leading: `relaxed`, max-width: `65ch`)
  - Metadata/Mono: `text-xs uppercase tracking-wider`

## Motion
- Scroll-Anchoring / Scrollytelling: Pinned scroll section in Hero to expand the video frame from 40% to 100% and fade overlays/typography.
- Scroll-Reveal Staggers: Staggered entrance animations for service modules in "What We Do".
- Physics-based spring curves for interactive hovers.
- Reduced Motion: Fallback to static fully scaled layout with text visible if `prefers-reduced-motion` is active.

## Spacing & Density
- High visual variance: Asymmetric split-screen grid, stark alignment.
- Dense data is avoided; whitespace acts as the separator.
- Thin borders (1px hairline) instead of card boundaries.
