# TalentXM motion guide

How the site moves: animation, transitions and scroll behaviour, and the rules that keep them on brand. Read this with `BRANDING.md` before adding or changing any motion.

## Direction

The site should sell by sight: a visitor should see how an agent works, not only read about it. Motion is the tool for that.

**References** (given by the team, studied in their source code):

| Reference | What we take | What we leave |
|---|---|---|
| Squarespace | One shared scroll reveal, a small set of easing curves, cards that respond on hover, a rail of large cards, full support for reduced motion | Hero video (we have no footage yet), counting stats (we have no sourced numbers) |
| Lusion | Very large display type against small text, headings that rise from behind a mask, rolling button labels, one signature visual in the hero, a huge closing call to action, sections that slide over each other | Hijacked scrolling, blocked zoom, sound, a heavy 3D scene, no reduced-motion support |

**Level chosen:** hybrid. A refined base on every section, plus signature moments on the home page: the logo form in the hero and closing call, and a scroll-lit statement. Home sections are built as one idea each, set large, not as rows of identical cards.

## Principles

1. **Motion explains the product.** The strongest animation on a page shows an agent doing its job: inputs arrive, the agent acts, a person decides, systems update.
2. **One idea per section.** A section gets one motion pattern, not three.
3. **Content never depends on motion.** Everything is in the server HTML and readable with JavaScript off, with reduced motion on, and on a slow phone.
4. **Play once.** Reveals run the first time an element enters the screen and never replay while scrolling up and down. The exception is depth on scroll, which is tied to scroll position by design and settles flat.
5. **Fast in, calm after.** Entrances are quick and ease out; nothing loops except the logo form and the small scroll hint.
6. **The page scrolls natively.** No smooth-scroll library and no scroll hijacking. The one exception is "Soft scroll" below, which only eases mouse-wheel steps.

## Tokens

Defined in `app/globals.css` under `:root`. Use these; do not write new durations or curves in components.

| Token | Value | Use |
|---|---|---|
| `--txm-dur-fast` | 200ms | Colour and state changes |
| `--txm-dur-base` | 400ms | Hover movement, stage changes |
| `--txm-dur-reveal` | 800ms | Scroll reveals, load-in |
| `--txm-dur-slow` | 1200ms | Lines that draw |
| `--txm-ease-out` | `cubic-bezier(0.19, 1, 0.22, 1)` | Anything entering: reveals, cards lifting |
| `--txm-ease-sharp` | `cubic-bezier(0.4, 0, 0.1, 1)` | Direct interaction: rolling button labels |
| `--txm-ease-in-out` | `cubic-bezier(0.645, 0.045, 0.355, 1)` | State changes and drawn lines |
| `--txm-reveal-distance` | 24px | How far a revealed element travels |
| `--txm-stagger` | 80ms | Delay between items in a group |

Only `transform` and `opacity` are animated, so motion stays smooth on low-power devices.

## Patterns

Each pattern has one implementation. Reuse it; do not build a second version.

### Reveal

- **What:** an element fades in and rises 24px as it enters the screen.
- **Where:** section headers, card grids, any block below the first screen.
- **How:** `<Reveal>` in `components/motion/reveal.tsx`. Add `stagger` to reveal direct children one after another (card grids), and `reverse` to start from the last child (the stack diagram builds from the foundation up).
- **Trigger:** when 10% of the element is on screen, once. Elements already on screen at load are left alone, so nothing flashes.
- **Not for:** the first screen of a page (use Load-in), or text inside a card that is already being revealed.

### Heading reveal

- **What:** each word of a heading rises from behind a mask, 45ms apart.
- **Where:** the hero H1 on load; section H2s on scroll via `<SectionHeader reveal>`; the closing call to action.
- **How:** `<SplitText text="…" />` in `components/motion/split-text.tsx`. The words stay real text, so screen readers and search engines read the heading normally.
- **Not for:** body copy, or headings longer than about twelve words.

### Load-in

- **What:** the pieces around the hero headline (eyebrow, lede, buttons, scroll hint) fade up in sequence after the headline.
- **How:** class `txm-load` with `style={{ "--i": n }}` for the order. Built into `Hero`.
- **Hero gate:** the load-in and the headline words wait, paused, until the fonts are ready and the logo form has drawn its first frame (or fallen back), capped at 1.2 seconds. Then `<HeroGate>` (`components/motion/hero-gate.tsx`) sets `data-ready` and the hero plays in one piece, so visitors never see it assemble. The hold applies only with scripting on and motion allowed; without JavaScript, or with reduced motion, the hero shows at once.

### Display type

- **What:** the large, tight headline. It is what makes the page feel designed before anything moves.
- **How:** `.txm-display` (hero, up to 88px) and `.txm-display-xl` (closing call, up to 120px). Enable with `<Hero display>` and `<CTABand size="xl">`.
- **Limit:** one display headline per screen.

### Logo form

- **What:** the TalentXM mark larger than the hero and cut by its top, bottom and right edges, as on the brand essence board ("Human Intelligence Extended"). Orange, yellow and teal blend inside it; its rims glow against deep navy. It is drawn in 3D from its first frame: it breathes slowly, catches light from the pointer and recedes as the page scrolls.
- **How:** `<LogoForm />` in `components/motion/logo-form.tsx`, with the mark's paths in `components/brand/mark-paths.ts`. WebGL (`components/motion/logo-form-gl.ts`) starts as soon as the component mounts and draws the mark with one fragment shader. Raw WebGL, no library. The shader reads a signed distance field of the mark that is built once per page in a Web Worker (`logo-field.ts`, `logo-field.worker.ts`, `logo-field-build.ts`), so the hero and the closing band share one field and the main thread stays free; browsers that cannot draw in a worker build it on the main thread. The inline SVG is in the HTML but stays hidden while WebGL starts (CSS `@media (scripting: enabled)`), so the flat version never flashes first.
- **Variants:** `tone="hero"` on the home page, starting below the header and continuing past the hero into the section after it (both sit in one `.txm-bleed` wrapper, so there is no line between them); `tone="closing"` in the home closing call, placed like the hero; `tone="soft"`, placed further right, on every interior `Hero`.
- **Brightness:** `intensity` (0 to 1) scales the whole form, glow included, in the shader and on the SVG fallback. Defaults: hero 0.8, closing 0.55, soft 0.85. Keep the closing band dimmer than the hero.
- **Rules:** the form stays on the right so the headline on the left keeps its contrast, and never sits under the header; on small screens it sits behind the text at reduced opacity; decorative and hidden from assistive technology.
- **Fallback:** without JavaScript, without WebGL (`data-gl="off"`), if the WebGL context is lost, if the first frame has not arrived after 2.5 seconds, or with reduced motion, the still SVG shows.
- **Limit:** heroes and closing bands only, so at most two per page. Do not place it behind body content.

### Rail

- **What:** a horizontal row of large cards that scrolls sideways and snaps to each card.
- **How:** `<Rail label="…">` in `components/motion/rail.tsx` with `<li>` children. It uses native scrolling, so touch, trackpad and keyboard work. The arrow buttons move exactly one card (measured from layout, so coverflow scaling does not shorten the step) and switch off at either end. With a mouse the row can be dragged sideways; a drag never opens the card it ends on. A thin line under the rail shows the visible share and position. `tone="dark"` on deep navy sections.
- **Not for:** fewer than four cards (use a grid).

### Hover

- **Cards:** `.txm-card` lifts 4px, gains a deeper shadow and an orange-tinted border, over 400ms.
- **Buttons:** on filled and outline buttons the label rolls up and a copy rolls in from below (`.txm-roll`, built into `ButtonLink`). Text links keep the arrow nudge.
- **Rule:** hover effects only run on devices with a real pointer.

### Numbered steps

- **What:** a process as ruled columns, "1. Title" with one line under it; the columns rise in one after another.
- **How:** `<NumberedSteps>` in `components/sections/blocks.tsx`, built on `<Reveal stagger>`.
- **Where:** How we work (home), How it works (AI Agents), How an engagement works and How we vet talent (Flexible Talent).

### Soft scroll

- **What:** a mouse wheel moves the page in steps; the page eases towards where the wheel is heading instead.
- **How:** `<SmoothScroll>` in `components/motion/smooth-scroll.tsx`, mounted once in `app/layout.tsx`. No library. It only handles wheel steps of 50px or more; trackpads, touch, the keyboard, the scrollbar and anchor links scroll natively, and any of them cancels the easing at once. Areas that scroll by themselves and a locked page (open menu) are left alone.
- **Reduced motion:** off.

### Logo form draw-in

- **What:** on load the logo form appears as a thin outline that draws itself (1s), then lights up as the WebGL form fades in over the lines and the outline fades out. The form holds still (no breathing, pointer light or scroll response) until it is fully lit. The light-up never starts before the outline has finished drawing: `logo-form.tsx` waits for both the first WebGL frame and the end of the draw animation, then sets `data-lit`, which fades the canvas in (800ms, `HOLD_MS`) and the outline out. This matters on later pages, where the form is ready at once. Every contour of the mark (the outer edge, the three openings, the dot and the pill) draws at the same time as a hairline. While held, the breathing warp is off, so the lit form sits exactly on the outline; the warp then eases in over 2.4s (`BREATH_IN_MS`), after the outline has gone.
- **How:** the `txm-form-draw` SVG in `components/motion/logo-form.tsx`; timings in `app/globals.css` ("Draw-in").
- **Fallback:** without JavaScript, without WebGL or with reduced motion there is no outline; the still form shows as before.

### Scroll entrances: Deck, Cascade, Enter

Added Dec 2026 at the owner's request for a more immersive scroll. These are tied to scroll position (CSS `animation-timeline: view()`), so they run in reverse when scrolling up; this is a deliberate exception to "Play once". Each element comes to rest fully visible. CSS for all three is in `app/globals.css` under "Scroll entrances".

- **Deck** (`txm-deck` with `data-cols="2|3"` on a `<Reveal stagger>` grid of real cards): the cards rise in; from 1024px they start as a loose, slightly rotated overlap and spread into the grid. The move is small and eased. It starts once a card is clearly on screen (12% of its pass through the viewport) and finishes near the middle of the screen (46%), with an even ease-in-out so the motion is spread across that scroll; Enter and Cascade use 8% to about 30%. Use only on cards with a solid background, or the overlapping text is unreadable. Where: What we do (home), Our AI solutions, the agent cards on Industry Agents.
- **Cascade** (`txm-cascade` on a `<Reveal stagger>`): ruled columns rise in one after another. Where: `<NumberedSteps>`, and the model and reason columns on Flexible Talent.
- **Enter** (`txm-enter`, `txm-enter-side`, `txm-enter-kids`): a block rises in as it comes on screen; the side variant slides in from the left at 1024px and up. Where: every `<SplitSection>` (title from the side, each block of content rising).
- **Fallback:** browsers without scroll-driven animations get the stepped reveal for Deck and Cascade and a still layout for Enter. Reduced motion: all three are still.

### Scroll-linked type and layout

CSS scroll-driven animations (`animation-timeline`) in `app/globals.css`, used in place of card grids on the home page. They are tied to scroll position, so they also run backwards, and everything comes to rest fully visible. With reduced motion, or in browsers without support, the layout is shown still and complete.

- **Scroll-lit statement** (`<ScrubStatement>` in `components/motion/scroll-type.tsx`): a large sentence whose words brighten one after another as it moves up the screen. One per page.
- **Step words** (`<StepWords>`, same file): a real sequence set as very large words that start as outlines and fill in, left to right, one after another; each body line rises in after its word. Not scroll-linked: it plays once, on time, when the list comes into view (`Reveal`), so every word always ends complete. Use only for content that is a sequence.
- **Coverflow rail** (`<Rail coverflow>`): cards near the edges of the rail turn away in 3D, hinged on the edge that faces the middle of the rail, and darken while staying opaque; cards fully in view face forward. The hinge means a turning card only gets narrower, so it never swings into its neighbour. Driven by the rail's own sideways scroll. From 768px up.

### Sheet

- **What:** a dark section with rounded top corners that overlaps the section before it, so it appears to slide over the page.
- **How:** class `txm-sheet` on a dark `Section`. Give the section before it extra bottom padding.
- **Limit:** once per page.

### Page transition

- **What:** on navigation the old page fades out quickly (160ms) and the new one rises in (460ms). The header does not move.
- **How:** `app/template.tsx` wraps every page in React's `ViewTransition`; the header is anchored with `viewTransitionName: "site-header"`. Browsers without support simply switch pages.
- **Scroll:** `<html data-scroll-behavior="smooth">` lets Next jump to the top of the new page instantly. Without it, the global smooth scroll animates that jump and the transition cuts it short, leaving the new page part-way down.

### Closing call

- **What:** a deep navy band with the largest type on the page and the logo form drawn as in the hero, but dimmer (`tone="closing"`), with the primary action as a white pill.
- **How:** `<CTABand size="xl">`.

## Scroll triggers

- Threshold: 10% of the element visible, with the trigger line 6% above the bottom of the screen.
- Once only. If a visitor leaves the page and comes back, revealed elements stay revealed.
- Sticky or fixed content must clear the fixed header; use `--txm-header-h`.
- In-page links land below the header (`scroll-padding-top` is already set).

## Brand in motion

- Moving colour is limited to the logo form, on deep navy. The brand colours never blend in UI fills (BRANDING.md, "Gradient").
- Text on yellow or orange is navy, never white.
- One bright colour per component still applies when things move.

## Accessibility

| Pattern | With "reduce motion" on |
|---|---|
| Reveal, heading reveal, load-in | Content is visible immediately, no movement |
| Logo form | Still SVG, no WebGL, no drift |
| Scroll-linked type and layout | Shown still and complete |
| Rail | Still scrolls; buttons jump without animation |
| Hover lift and rolling labels | Off |
| Drawn line | Shown complete |
| Page transition | Instant page change |
| Scroll hint | Still |

Also:
- Keyboard focus is always visible, and focus order follows the reading order.
- Nothing flashes. The only thing that moves by itself for long is the slow drift of the logo form.
- Zoom and text selection are never disabled.

## Performance

- No animation library is installed. Reveals use `IntersectionObserver` plus CSS; scroll-linked type and layout is pure CSS; the logo form is an inline SVG plus, on the home hero, one raw WebGL fragment shader.
- The WebGL logo form caps the pixel ratio at 1.5 and pauses when it is off screen or the tab is hidden. Its distance field is built once per page in a worker and shared by every form, so it adds no long task to the main thread.
- The hero headline is real text and appears within the first second; the canvas starts after the page is interactive.
- Every observer, listener and animation loop is cleaned up when a page is hidden, because Next keeps previous pages mounted.
- Before adding a dependency (Motion, GSAP, three.js), show that the pattern cannot be built with what is here.

## Mobile

- Logo form sits behind the text at reduced opacity.
- Coverflow is still below 768px; the statement and step words still animate.
- Rails use native swipe with snap.
- Hover effects do not run on touch.

## Home page script

Sections follow the Phase 1 Final Copy (H-01 to H-11).

| # | Section | Motion |
|---|---|---|
| 1 | Hero (H-01) | Held until ready (hero gate); display headline rises word by word; logo form (WebGL) continuing past the hero; load-in |
| 2 | Partner ecosystem (H-02) | Still; shares the hero's surface |
| 3 | What we do (H-03) | Heading reveal; three cards as a deck |
| 4 | AI pilots are easy (H-04) | Scroll-lit statement |
| 5 | AI agents, industry agents, flexible talent, enterprise solutions (H-05 to H-07b) | Two-column sections; Enter |
| 6 | How we work (H-08) | Numbered steps; Cascade |
| 7 | Why TalentXM (H-09) | Enter; four titles that open one at a time |
| 8 | Recognized for innovation (H-10) | Enter |
| 9 | Closing call (H-11) | Display-XL headline on deep navy with a dimmer logo form |

Removed with the earlier home page and the retired pages (they remain in git history): the agent flow, the spotlight index, the hours band and the expanding industry panels. `<Rail>` and `<StepWords>` are still in the codebase but no page uses them.

## Roadmap for other pages

Not built yet; apply with the same components.

- **POC Library:** staggered grid; on the POC page, a progress line on the walkthrough timeline tied to the video.
- **Later, with assets:** short self-hosted video loops on POC cards, and shared-element transitions from a card to its page.

## Adding motion

1. Check whether a pattern above already does it.
2. Use the tokens; animate only `transform` and `opacity`.
3. Keep content in the server HTML; put only the behaviour in a small client component.
4. Add the reduced-motion behaviour to the table above, and clean up in effects.
5. Update this file in the same change.
