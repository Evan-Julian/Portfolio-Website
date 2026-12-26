---
name: Evan Monochrome Editorial
description: Dark monochrome portfolio system for an information systems graduate working across frontend, UX, and data.
colors:
  primary: "#F5F5F2"
  secondary: "#9A9A96"
  tertiary: "#FFFFFF"
  neutral: "#090909"
  surface: "#111111"
  on-primary: "#090909"
  line: "#2C2C2A"
typography:
  display:
    fontFamily: Manrope
    fontSize: clamp(4rem, 11.8vw, 10rem)
    fontWeight: 600
    letterSpacing: "-0.105em"
  heading:
    fontFamily: Manrope
    fontSize: clamp(2.375rem, 5.4vw, 4.625rem)
    fontWeight: 600
    letterSpacing: "-0.085em"
  body:
    fontFamily: Manrope
    fontSize: 0.8125rem
    lineHeight: 1.9
  label:
    fontFamily: DM Mono
    fontSize: 0.625rem
    letterSpacing: "0.09em"
rounded:
  sm: 0
  md: 0.25rem
  lg: 50%
spacing:
  sm: 0.5rem
  md: 1rem
  lg: 2rem
  section: clamp(5.625rem, 11vw, 9.6875rem)
motion:
  duration: 800ms
  easing: cubic-bezier(0.2, 0.75, 0.25, 1)
  reducedMotion: respect user preference
---

# Design direction

A dark monochrome portfolio for an Information Systems graduate focused on frontend development and UI/UX, with supporting work in data analytics and machine learning. Use near-black page surfaces, white primary type, quiet gray secondary type, editorial scale, and deliberate whitespace. Keep cards flat and let project imagery and typography carry hierarchy.

## Layout and interaction

- Use a responsive shell and collapse project, skill, and social layouts for narrow screens.
- Keep navigation sticky and legible; provide a compact mobile menu.
- Reveal content on scroll only to guide attention; honor reduced-motion preferences.
- Social destinations appear as outlined icon buttons with readable labels and adequate touch targets.
- Selected work is a horizontal carousel that advances one project at a time, pauses on hover or keyboard focus, and includes manual previous/next controls.\n- Footer offers short section links for Work, About, Skills, and Contact.
- Use semantic landmarks, accessible names for icon links, and visible keyboard focus.
- Palette remains black, white, and neutral gray at rest. Project, skill, and portrait imagery stays grayscale until hover or keyboard focus reveals its original color. The hero uses layered grayscale light forms that drift at different speeds behind a headline sized to remain within the viewport. A restrained custom cursor follows pointer movement on desktop and expands over links; touch layouts and reduced-motion preferences keep the native cursor. Motion remains subtle and avoids obscuring content.





