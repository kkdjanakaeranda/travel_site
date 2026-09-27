---
name: travel-ui-design-system
description: UI/UX design system guide for the travel platform, covering Tailwind tokens, color palette, typography, micro-interactions, responsive breakpoints, and accessibility.
---

# Travel UI Design System & Component Guidelines

## Color Palette Tokens
- **Primary (Deep Emerald)**: `#0F766E` (Tailwind `teal-700`), hover `#0D9488` (`teal-600`), light accent `#F0FDF4`
- **Secondary (Ocean Blue)**: `#0284C7` (Tailwind `sky-600`), hover `#0369A1` (`sky-700`)
- **Accent (Warm Amber / Gold)**: `#F59E0B` (Tailwind `amber-500`), hover `#D97706` (`amber-600`)
- **Background**: `#F8FAFC` (`slate-50`), cards `#FFFFFF`
- **Dark / Contrast**: `#0F172A` (`slate-900`), text body `#334155` (`slate-700`), muted `#64748B` (`slate-500`)

## Typography Standards
- Headings: Display font with bold tracking, clear visual hierarchy (`text-3xl` to `text-5xl` for Hero/Section titles).
- Body: 16px base, comfortable line height (`leading-relaxed`), high contrast ratio (WCAG AA compliant >= 4.5:1).

## Image & Media Rules
- High-quality Unsplash CDN URLs with automatic WebP conversion and fallback SVG placeholders on `onError`.
- Lazy loading via native `loading="lazy"` or IntersectionObserver.
- Maintain aspect ratio (`aspect-[4/3]`, `aspect-[16/9]`, `aspect-square`).

## Micro-Interactions & Framer Motion
- Subtle card lift on hover (`y: -4px`, shadow elevation).
- Scroll reveal with `framer-motion` variants.
- Sticky Navbar transition from transparent (at top) to white/blurred backdrop (`backdrop-blur-md bg-white/90 shadow-sm`) when scrolled > 50px.
- Full respect for `prefers-reduced-motion`.
