# Modern Cinematic Editorial CSS Prompt — Musée 2046

Copiez-collez ce prompt pour transformer le design de [`app/globals.css`](./app/globals.css) vers une esthétique **éditoriale cinématique haut de gamme** inspirée des musées contemporains et de la maquette fournie :

```markdown
Redesign `app/globals.css` (while keeping every existing CSS class name, accessibility mode `body.contrast`, `body.readable`, `body.calm`, `--scale`, and `prefers-reduced-motion: reduce` intact) into an **ultra-modern, cinematic editorial museum aesthetic** inspired by luxury travel & contemporary exhibition websites:

1. **Minimalist Cinematic Navbar (`.nav`)**:
   - Sleek translucent obsidian bar (`rgba(7, 11, 22, 0.78)` with `backdrop-filter: blur(20px) saturate(180%)` and a razor-thin `1px solid rgba(255, 255, 255, 0.08)` bottom border).
   - Uppercase, wide-tracked navigation links (`font-size: 0.76rem`, `letter-spacing: 0.14em`, `text-transform: uppercase`, `font-weight: 700`) with a subtle animated underline on hover/active (`::after` scaleX transition).

2. **Cinematic Full-Bleed Editorial Hero (`.hero`)**:
   - Center-aligned editorial composition (`text-align: center`, generous vertical padding `clamp(5rem, 12vh, 8.5rem)`), deep atmospheric slate-to-midnight gradient with a soft misty horizon vignette (`::after` linear-gradient fading into the page).
   - Small uppercase tracked eyebrow badge (`letter-spacing: 0.24em`, `font-size: 0.75rem`, refined pill or hairline border instead of loud cartoon tilt).
   - Monumental display headline (`clamp(2.6rem, 7.5vw, 5.2rem)`, tight `line-height: 0.98`, `letter-spacing: -0.02em`, `font-weight: 900`) with a subtle slow-shimmering metallic gold-to-ice gradient on `<em>`.
   - Centered `.cta` buttons and centered sleek glassmorphic `.memory` gauge bar (`backdrop-filter: blur(16px)`, `border: 1px solid rgba(255,255,255,0.14)`).

3. **Editorial Gallery Aesthetic for Sections, Cards & Wings**:
   - Generous whitespace (`padding: 5.5rem 0`), refined muted slate surfaces (`#f7f8fa` / `#ffffff`), subtle `1px solid rgba(15, 23, 42, 0.08)` hairline borders, and soft multi-layered ambient shadows instead of heavy borders.
   - `.wing-card` & `.card`: crisp architectural cards with `border-radius: 20px`, smooth `cubic-bezier(0.22, 1, 0.36, 1)` hover elevation, subtle top-edge light highlight, and restrained badge styling.
   - `.banner`: replace the comic-style box shadow with an understated luxury exhibition plaque (dark obsidian or warm champagne gold with `1px` border and tracked-out serif/sans typography).

4. **Signature Modern CSS Animations (GPU-only, disabled under `body.calm` & `prefers-reduced-motion`)**:
   - Slow atmospheric mist/aurora drift in `.hero::before` (`@keyframes mistDrift`).
   - Subtle staggered entrance fade-up (`@keyframes editorialReveal`) on hero elements.
   - Magnetic sheen sweep (`::after`) on primary buttons and subtle pulsing temporal beacon on `.today-line::after`.
   - Crisp `modalPop` scale-fade on `dialog#modal[open]` and `msgSlideIn` on `.det-msg`.

5. **Preserve Scoped Wings & Accessibility**:
   - Keep `.health-room`, `.space-room`, `.ce` (Cyber Escape), and `.det-shell` (To IA or not to BE) cohesive, refined, and 100% compliant with `body.contrast`, `body.readable`, `body.calm`, and `--scale`.
```
