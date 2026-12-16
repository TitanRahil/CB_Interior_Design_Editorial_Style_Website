# Motion brief for CB Interior Design

## Ground rules
- This is an existing site. **Add motion only.** Do not change layout, copy, fonts, colours, photos or routes.
- Keep the current framework and router (the dev server on port 5173 suggests Vite; check `package.json`). Do not migrate to Next.js.
- Add only: `gsap` (ScrollTrigger, SplitText), `@gsap/react` if the project uses React, and `lenis`.
- Animate only `transform`, `opacity` and `clip-path`.

## Tokens
- Text and image entrances: `expo.out`. Page transition: `power4.inOut`.
- Hover 0.4s, text 0.9s, images 1.4s, stagger 0.08s.
- No bounce, no spin.

"Text reveal" below means: SplitText lines with a mask, `yPercent 110 -> 0`, trigger at `top 85%`, once.
"Image reveal" means: clip wipes bottom to top while the image goes `scale 1.08 -> 1`.

## Global
- Lenis smooth scroll (`lerp: 0.08`), synced with ScrollTrigger. Anchor links such as `/#contact` must still work, with an offset for the floating nav.
- Nav pill: fades down on first load; hides on scroll down, returns on scroll up.

## Home page, top to bottom

### Hero ("Spaces Designed Around the Way You Live.")
- Load: photo eases `scale 1.08 -> 1` over 1.8s; eyebrow fades in; headline lines rise; paragraph, then both buttons, fade up. Done within 2.5s.
- Scroll: photo moves at a slower speed than the page (`yPercent 0 -> 12`, scrubbed); text fades out.

### 01 Architectural Philosophy
- Text reveal on the heading and the large serif paragraph.
- Divider lines draw from left (`scaleX 0 -> 1`).
- Three columns (Personalised Direction, Attention to Detail, Budget & Coordination) fade up, staggered.

### 02 Featured Residences
- Image reveal on all four project photos.
- Light parallax inside each frame (`yPercent -4 -> 4`); keep the image scaled enough that no edge shows.
- Blue Diamond and 1865 Brickell Place: start the right one 0.15s after the left.
- Hover: image `scale 1.04`, "View Project" arrow moves up and right.
- Click: page transition (below).

### 03 Services
- Rows fade up, staggered; divider lines draw in.
- Hover: keep the existing underline, dim the other two rows to 0.4, nudge the arrow.

### 04 Design Process (dark section)
- Pin is not needed. As the section scrolls through, a line fills from 01 to 04 and each step brightens when the line reaches its dot.
- Keep hover highlighting working; hover takes priority over scroll.

### 05 Principal
- "CELINA" slides in from the left and "BASAGOITIA" from the right, `x: 40px -> 0` with fade.
- Text reveal on the large quote; the two body paragraphs fade up.

### 06 Consultation
- Dark panel text reveals; form fields fade up, staggered.
- Field focus: underline draws from left. Never delay or block typing.

### Footer
- One quiet fade. Nothing else.

## Project pages (`/projects/...`)
- Transition in: an off-white panel slides up showing the project name, the route changes, the panel leaves upward. About 1.2s total.
- New page starts at the top. Browser back and forward must work. Call `ScrollTrigger.refresh()` after images load.
- Title: text reveal. Photos: image reveal.

## Quality bar
- `prefers-reduced-motion`: no smooth scroll, parallax or wipes; short fades only.
- On screens under 768px: no parallax, shorter distances.
- Content must be visible if an animation fails to run.
- Clean up GSAP instances when routes change.
