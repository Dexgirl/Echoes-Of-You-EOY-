# Echoes of You

> *Some moments deserve to live forever.*

A personal digital time capsule — an intimate, dreamy single-page web app for sealing memories, dreams, and quiet moments, then drifting back to find them again.

![A vessel for the moments that matter](https://img.shields.io/badge/aesthetic-Studio_Ghibli_meets_cyberpunk_dusk-d4915c?style=flat-square)

## ✨ What's inside

- **Cinematic hero** — Canvas-rendered floating memory orbs that drift and react to your cursor, layered over a subtle twinkling starfield. Tagline types itself out, cycling through phrases.
- **Compose form** — Floating-label inputs, custom illustrated mood selector with halo glows, vintage-polaroid date picker, drag-and-drop image upload, and a real voice recorder with a live waveform visualization (Web Audio API + MediaRecorder).
- **Sealing animation** — Submitting a capsule triggers a GSAP timeline: a luminous core forms, rings expand outward, the core collapses, and *"sealed"* breathes onto the screen.
- **Memory gallery** — A masonry grid of capsules. Each card carries the glow of its mood; locked capsules blur until their unlock date. Mood filter pills along the top.
- **Mood-based environmental effects** — Open a capsule and the modal fills with weather: floating petals (love), gentle rain (melancholy), drifting dust motes (nostalgia), rising fireflies (hope), warm light rays (joy), or sparkles (wonder).
- **3D time travel** — Drag the scrubber and your memories slide forward and back on a perspective-skewed filmstrip, scaling and blurring as they recede.
- **Lock until** — Seal a capsule for your future self, with a live countdown.
- **Shareable links** — Each memory gets a `#memory=ID` deep link; tap Share for native share sheet on mobile or clipboard copy on desktop.
- **Local & private** — Everything lives in `localStorage`. No backend. No tracking.

## 🚀 Getting started

It's a static site. Three files, zero build step.

### Option 1 — open it directly

```bash
# Just double-click index.html, or:
open index.html
```

> ⚠️ Some browsers restrict `MediaRecorder` and clipboard APIs on the `file://` protocol. If voice recording or sharing misbehaves, use Option 2.

### Option 2 — serve it locally

```bash
# Python (pre-installed on macOS / most Linux)
python3 -m http.server 8000

# OR Node, if you have it
npx serve .
```

Then visit `http://localhost:8000`.

## 📁 File structure

```
echoes-of-you/
├── index.html      ← Markup + Tailwind config
├── styles.css      ← Custom CSS (glassmorphism, polaroid, FX, timeline)
├── app.js          ← Hero canvas, form logic, gallery, modal, timeline
└── README.md
```

## 🎨 Design choices

| Element     | Choice                                              | Why                                                                  |
| ----------- | --------------------------------------------------- | -------------------------------------------------------------------- |
| Display     | **Instrument Serif** (italic for emphasis)          | Editorial warmth, handwritten softness. Feels intimate, not techy.   |
| Body        | **Manrope**                                         | Rounded geometric sans with personality — readable but characterful. |
| Base color  | `#0a0914` midnight                                  | Dark, but warm-tinted (not cold black).                              |
| Accents     | Amber `#f4b87c`, teal `#5fbcc9`, blush `#f5c2c5`, lavender `#bfa8dd` | A dusk-at-the-end-of-summer palette.                |
| Texture     | SVG fractal-noise grain at 7% opacity, overlay blend | Anti-AI sheen. Adds film-like atmosphere.                            |
| Motion      | GSAP for orchestrated timelines, vanilla rAF for canvas | 60fps everywhere; canvas for the dozens of orbs.                  |

## 🛠 Tech

- **Tailwind CSS** via Play CDN (zero config)
- **GSAP 3** for the sealing animation, page reveals, and stagger
- **Vanilla JS** — no framework, no bundler. Single ~750-line `app.js`.
- **Web APIs** — Canvas 2D, Web Audio + MediaRecorder, Drag-and-Drop, Web Share, IntersectionObserver, localStorage.

## ⌨️ Keyboard

- **Esc** — close any open memory

## 🔒 Privacy

All capsules — text, images, voice notes — are stored only in your browser's `localStorage`. Clearing site data deletes everything. Nothing leaves your device.

> Storage is roughly 5–10 MB depending on browser. Voice notes and images are base64-encoded and count against this. If you fill it up, the app will warn you.

## ♿ Accessibility

- Semantic landmarks (`<nav>`, `<section>`, `<footer>`)
- ARIA on toggleable buttons (`aria-pressed`)
- Modal: `role="dialog"`, `aria-modal`, focus trap on Esc
- Honors `prefers-reduced-motion` (animations collapse to instant)
- Visible focus states preserved on all interactive elements

## 🌅 A note from the maker

This was built as a love letter to small forevers — the kind of moments you didn't think to photograph but couldn't bear to lose. Use it for the ones that matter to you.

— with care
