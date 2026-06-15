---
name: Samarkand Local Mate
colors:
  surface: '#fbf9f4'
  surface-dim: '#dbdad5'
  surface-bright: '#fbf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ee'
  surface-container: '#f0eee9'
  surface-container-high: '#eae8e3'
  surface-container-highest: '#e4e2dd'
  on-surface: '#1b1c19'
  on-surface-variant: '#3e494b'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f1ec'
  outline: '#6e797c'
  outline-variant: '#bdc9cb'
  surface-tint: '#006875'
  primary: '#006672'
  on-primary: '#ffffff'
  primary-container: '#008190'
  on-primary-container: '#f8feff'
  inverse-primary: '#6fd5e7'
  secondary: '#9f4122'
  on-secondary: '#ffffff'
  secondary-container: '#fd8864'
  on-secondary-container: '#732104'
  tertiary: '#74570f'
  on-tertiary: '#ffffff'
  tertiary-container: '#8f7027'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#9eefff'
  primary-fixed-dim: '#6fd5e7'
  on-primary-fixed: '#001f24'
  on-primary-fixed-variant: '#004e59'
  secondary-fixed: '#ffdbd0'
  secondary-fixed-dim: '#ffb59f'
  on-secondary-fixed: '#3a0a00'
  on-secondary-fixed-variant: '#802a0d'
  tertiary-fixed: '#ffdfa0'
  tertiary-fixed-dim: '#e8c170'
  on-tertiary-fixed: '#261a00'
  on-tertiary-fixed-variant: '#5c4300'
  background: '#fbf9f4'
  on-background: '#1b1c19'
  surface-variant: '#e4e2dd'
typography:
  headline-xl:
    fontFamily: Noto Serif
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Noto Serif
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Noto Serif
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Noto Serif
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 20px
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style
The brand personality is that of a "Knowledgeable Friend"—someone who knows the hidden alleyways of the Registan but also understands the needs of a modern solo traveler. This design system bridges the gap between ancient history and contemporary digital convenience.

The visual style is **Modern / Corporate** with **Minimalist** influences, ensuring that the interface never distracts from the vibrant photography of Uzbekistan. It uses high-quality white space to provide a "breathable" and "safe" feeling, while utilizing rich, Silk Road-inspired accents to ground the experience in its specific cultural context. The emotional response should be one of curated adventure: professional, reliable, and deeply hospitable.

## Colors
The palette is inspired by the architectural and natural landscape of Samarkand.

*   **Primary (Samarkand Turquoise):** A deep, vibrant turquoise used for primary actions, navigation, and branding. It represents the iconic tilework of the Shah-i-Zinda.
*   **Secondary (Terracotta Sunset):** A warm earth tone used for secondary buttons, status indicators for "active" or "live" events, and small decorative accents.
*   **Tertiary (Silk Sand):** A soft gold used for rating stars, badges, and premium highlights.
*   **Neutral (Parchment & Clay):** The background is a clean off-white (`#F9F7F2`) rather than a sterile pure white, creating a more welcoming, organic feel. Text is set in a deep Charcoal-Teal to maintain high legibility while remaining softer than pure black.

## Typography
This design system employs a sophisticated pairing of an elegant serif and a friendly, contemporary sans-serif.

*   **Headlines (Noto Serif):** Used for main titles and section headers. The serif typeface evokes the literary and historical weight of the Silk Road. It is authoritative yet graceful.
*   **Body & UI (Be Vietnam Pro):** Chosen for its high legibility and warm, approachable character. It handles the functional aspects of the app (booking details, guide profiles, messaging) with modern efficiency.
*   **Scaling:** On mobile devices, `headline-xl` should be avoided; use `headline-lg-mobile` for top-level page headers to ensure the text doesn't wrap awkwardly.

## Layout & Spacing
The layout follows a **Fluid Grid** model with a soft 8px spacing rhythm. 

*   **Mobile (up to 599px):** 4-column grid. 16px side margins. 20px gutters. Content is primarily stacked vertically.
*   **Tablet (600px - 1023px):** 8-column grid. 32px side margins. Cards often span 4 columns.
*   **Desktop (1024px+):** 12-column grid. Max-width of 1280px. 64px side margins.

Horizontal spacing between elements (e.g., icons next to text) should default to `sm` (12px). Vertical spacing between distinct sections should be `lg` (48px) to maintain the minimalist, airy aesthetic.

## Elevation & Depth
Depth is conveyed through **Tonal Layers** and extremely soft **Ambient Shadows**.

We avoid heavy drop shadows to prevent the UI from looking dated. Instead, we use:
1.  **Level 0 (Background):** The off-white Parchment (`#F9F7F2`).
2.  **Level 1 (Cards/Containers):** Pure white surfaces with a subtle 1px border in a light clay color (`#E5E0D5`).
3.  **Level 2 (Active/Elevated):** A very soft, diffused shadow (Blur: 15px, Y: 4px, Color: `rgba(0, 0, 0, 0.04)`).

This subtle elevation creates a tactile feel without breaking the clean, modern aesthetic. Interactive elements like buttons use a slight downward translation (1px) on press to simulate a physical click.

## Shapes
The shape language is **Rounded**, reflecting the domes and arches of Samarkand's architecture.

*   **Standard Elements:** Buttons, input fields, and small cards use a 0.5rem (8px) radius.
*   **Feature Cards:** Larger elements like guide profile previews or "Experience" cards use `rounded-lg` (16px) to appear more inviting and friendly.
*   **Avatars:** Always circular to emphasize the personal, "Local Mate" 1:1 connection.

## Components

*   **Buttons:** Primary buttons are solid Samarkand Turquoise with white text. Secondary buttons use a Turquoise outline or a solid Terracotta for "Book Now" actions to create high-contrast urgency.
*   **Input Fields:** Ghost-style with a subtle clay border. Upon focus, the border transitions to a 2px Samarkand Turquoise stroke.
*   **Chips:** Used for "Interests" (e.g., "History," "Street Food," "Photography"). These should have a light turquoise background with dark turquoise text and no border.
*   **Cards:** Guide profile cards should feature a large, high-resolution photo of the guide in a local setting, with a floating "Rating" chip in the top-right corner using the Tertiary Silk Sand color.
*   **Lists:** Guide lists use a 24px vertical gap. Each list item is separated by a thin, light-clay divider that doesn't reach the full width of the container, maintaining an "editorial" look.
*   **Navigation:** A simple bottom navigation bar on mobile with clear icons and labels using the Primary color for the active state. On desktop, a clean top-bar with a "Become a Guide" CTA in Terracotta.
