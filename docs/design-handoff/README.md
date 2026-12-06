# Handoff: Sayam Damor — Victorian Playbill Portfolio

## Overview
A single-page, fully responsive personal portfolio for Sayam Damor (Full-Stack Engineer, CTO at Jolt Studios, B.Tech CSE at NIT Rourkela). Visual theme: Victorian letterpress playbill / 1860s newspaper (ornate rules, mixed wood-type faces, symmetrical framing, ticket-stub buttons).

## About the Design Files
`reference/Portfolio.dc.html` is a **design reference built in HTML** — it shows the intended look and behavior, not production code to ship as-is. Recreate it in a real web stack. No codebase exists yet, so the recommended target is **Next.js (App Router) + TypeScript**, deployed to Vercel/Netlify, with styles in CSS Modules or Tailwind. Static export is fine (no backend needed).

To view the reference locally: serve the `reference/` folder (`npx serve reference`) and open `Portfolio.dc.html`. `support.js` is only the prototype runtime — do not port it.

## Fidelity
**High-fidelity.** Colors, fonts, copy, spacing and interactions are final. Recreate pixel-close.

## Design Tokens
Colors
- Paper (page bg) `#f1e6cf` · Paper alt `#f5ecda` · Paper dark `#e6d6b5` · Hero frame fill `#efe3c8` · Form card `#f6e9b8`
- Ink `#1c1611` · Ink soft `#3d3126` · Muted `#5a4a38`
- Vermilion accent `#a82a1c` · Ochre (on dark section only) `#e0a23a` · Light text on dark `#d9cbb0`
- Body bg texture: `radial-gradient(rgba(120,90,40,.07) 1px, transparent 1px)` at `5px 5px`

Fonts (Google Fonts)
- `Ultra` — heavy slab display (SAYAM, project titles, "SKILLS")
- `Rye` — ornamental wood type (section titles, buttons, monogram)
- `Abril Fatface` — fat-face Didone (DAMOR outline, italics, subheads)
- `League Gothic` — condensed gothic (footer banner, "INTERNSHIPS")
- `IM Fell English` (+ italic) — body copy; `IM Fell English SC` — small-caps labels/nav
- `Special Elite` — typewriter (tech tags, contact form)

Type scale uses `clamp()`; key sizes: hero SAYAM `clamp(40px,12vw,190px)`, DAMOR `clamp(36px,10.5vw,160px)`, section H2 `clamp(40px,8vw,100px)`, body `clamp(17px,1.5vw,19px)` / line-height 1.55. No border radius except ovals. Shadows are hard offset: cards `6px 6px 0 #a82a1c` (hover `10px 10px 0`, translate -3px).

Recurring ornaments: `4px/6px double` ink borders; paired rules (3px solid + 1px solid, 6px tall); glyphs ❦ ☙ ❧ ✦ ⁂ ☞ in vermilion.

## Screens / Sections (top → bottom)
1. **Masthead nav** (sticky, z 50): monogram "SD" black box with offset outline, name in Rye + "Software Engineer · Est. MMXXV". Links with Roman numerals: II Home, III About, IV Exhibitions, V Skills, VI Calling Card. **< 1120px**: replaced by "☰ Contents" button → right-side drawer "Table of Contents" (dotted leaders, page numbers), closes on link/overlay/Esc; body scroll locked.
2. **Hero / Playbill** (`#bill`, min-height `100vh - 76px`): framed by `assets/engraved-border.webp` via `border-image: url(...) 132 150 150 150 round; border-width: clamp(26px,7vw,88px)`; inner 2px border + 1px outline inset 7px; corner ❦ ornaments. Content centered: small-caps "Est. MMXXV ✦ Portfolio ✦ MMXXVI", rules, **SAYAM** (Ultra) / **DAMOR** (Abril, transparent fill + 2px ink stroke, letter-spacing .12em), role line "Full-Stack Engineer · AI Builder · Hackathon Finalist", one-line intro, two **ticket-stub CTAs** (semicircle notches via radial-gradient mask, dashed inner rules): red "View the Exhibitions" → `#exhibitions`, black "Get in Touch" → `#calling-card`; hover rotate ±1.5° & lift 2px.
3. **About** (`#about`): newspaper masthead "The Daily Gazette", info bar, headline + deck, 3-column grid (auto-fit min 300px): oval double-ruled portrait (`assets/portrait.jpeg`, `filter: grayscale(1) sepia(.55) contrast(1.15)`, object-position 38% 25%) + stacked-type ad box "NOW ACCEPTING / INTERNSHIPS / and / FREELANCE / Projects. / GET IN Touch ☞" → contact; bio in CSS columns (`columns: 2 260px`, column-rule) with Ultra drop cap "S", signature right-aligned.
4. **Exhibitions** (`#exhibitions`, dark ink background): grid `auto-fill minmax(340px,1fr)`. Poster card: paper bg, double border, act label, title (Ultra), subtitle (Abril italic red), one-line hook, typewriter tech tags (rotated -1°), links "☞ See it Live" / "☞ Source" / "View Details". Click card → modal.
5. **Skills** (`#inventory`): double-framed specimen sheet "A Collection of SKILLS"; 7 cells separated by 1.5px ink rules (grid gap on ink bg); last cell spans full row. Headings alternate Ultra / Rye / Abril / League Gothic.
6. **Calling Card** (`#calling-card`): typewriter contact form (name, email, message; lined textarea) + card with oval "Edited by SD" emblem, name, GitHub, LinkedIn, email.
7. **Footer**: banner "SAYAM DAMOR, Full-Stack Engineer, | BUILT to be SHIPPED. | EVERY PROJECT, Since August 2025." + "Designed & Built by Sayam Damor ❦ ☝ Back to Top".

## Interactions & Behavior
- **Name hover (hero h1)**: on mouseenter (tap toggles on touch) each letter crossfades from ink to a **torn-newspaper clipping**: a layer with `background: newsprint.png` (560px tile, per-letter offset, 30% brown tint) clipped to text, with SVG filter `#torn-edge` (fractal-noise displacement applied to **alpha only** then composited with the source so interior text isn't warped; plus offset blurred shadow). Ink layer opacity 1→0, paper layer opacity 0→1 and `translateY(4px) scale(.97)`→none; 0.4s ease, 30ms stagger per letter. Same font/size as resting state.
- **Project modal**: centered dialog (max 860px), Esc / overlay / × closes; shows act, title, subtitle, description, Key Features list, Tech Stack tags, Live/Source buttons; body scroll locked.
- **Contact form**: required fields; on submit opens `mailto:sayamdamor05@gmail.com` with subject "Portfolio enquiry from {name}" and body message + sender; then shows "SENT" stamp + thank-you and "Send another". (Optional upgrade: Formspree/Resend for direct delivery.)
- Smooth scroll for anchors; sections use `scroll-margin-top: 80px`.
- Responsive: everything reflows via auto-fit grids and clamp(); nav switches at 1120px.

## State
`menuOpen`, `openProjectId | null`, `nameHover`, `form {name,email,msg}`, `sent`.

## Content Data
Projects (title · subtitle · hook · live · source · tech):
1. ODYSSEY · MARS-09 — Autonomous Mars-rover route planning that replans around hidden hazards and logs every decision. Award: Top 12 runner-up, HackInnovision 2026 (Track A). Live https://mars09.streamlit.app · https://github.com/sayamdamor05/Jalebi · Python, PyTorch, NumPy, Streamlit
2. PodSeek · Semantic Search — Live https://podseek.netlify.app · https://github.com/sayamdamor05/podseek · Next.js, TypeScript, Gemini, pgvector
3. LokVani · AI — Live https://lokvani-ai.vercel.app · https://github.com/sayamdamor05/lokvani-ai · React, Web Speech API, Gemini
4. FSOC PAT · Virtual Simulator — https://github.com/sayamdamor05/Project-Shawrma · React, Three.js, WebSockets, Tauri
5. YAKITODO · Pixel RPG — Live https://yakitodo.vercel.app · https://github.com/sayamdamor05/project-yakitori · React, TypeScript, Express, MongoDB, Firebase
Full descriptions & feature bullets: see `projects()` in the reference file. Skill groups: see `wares` in the reference file.

Links: GitHub https://github.com/sayamdamor05 · LinkedIn https://www.linkedin.com/in/sayamdamor · Email sayamdamor05@gmail.com

## Assets
- `assets/engraved-border.webp` — 1869 *FUN* magazine page (public domain), used as hero border-image.
- `assets/newsprint.png` — collage of text columns cropped from the same page; fill for name hover.
- `assets/portrait.jpeg` — user-supplied photo.

## Files
- `reference/Portfolio.dc.html` — full design (template + logic class at bottom)
- `reference/support.js` — prototype runtime only
- `reference/assets/*`
