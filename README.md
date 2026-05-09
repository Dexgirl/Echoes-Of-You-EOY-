# Echoes of You

> *The memories that stay yours forever.*

**Echoes of You** is a private memory time capsule — a four-page, color-shifting web experience for sealing moments and finding them again. Write a memory. Anchor it with an image, your voice, a feeling. Lock it for next year or the next decade. Drift back when your future self needs it.

[![Deployed on Vercel](https://img.shields.io/badge/deployed_on-Vercel-000?style=flat-square&logo=vercel)](https://echoes-of-you-eoy.vercel.app)
[![Made with Tailwind](https://img.shields.io/badge/styled_with-Tailwind_CSS-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![Animated with GSAP](https://img.shields.io/badge/animated_with-GSAP-88ce02?style=flat-square)](https://gsap.com)
[![No frameworks](https://img.shields.io/badge/JS-vanilla-f7df1e?style=flat-square&logo=javascript)](#)
[![License](https://img.shields.io/badge/license-MIT-purple?style=flat-square)](LICENSE)

---

## ✨ The experience

Four pages. Four colors. Four moods. They float. You drift between them with a scroll on desktop or a pinch on touch — and watch the whole world change color around you.

| | Page | Color | Energy |
|---|---|---|---|
| **01** | **Home** | Deep navy | Mysterious, sets the stage. Cyan and aurora orbs drift on a starfield. |
| **02** | **Create** | Warm orange | Action, warmth, invitation. Peachy orbs gravitate toward the seal button. |
| **03** | **Gallery** | Forest green | Organic, alive. Sage orbs hover over your masonry of memories. |
| **04** | **Timeline** | Deep purple | Dreamlike, retrospective. Magenta orbs trail the time scrubber. |

Each page is its own atmosphere. The orbs swap palette, the gradient skies fade across themes, the page indicator follows you on the right rail.

---

## 🎬 What it does

- 🌌 **Cinematic hero** — Canvas-rendered floating memory orbs drift, pulse, and flee from your cursor. A starfield twinkles behind. The tagline types itself out and cycles through four variations.
- 📝 **Compose form** — Floating-label inputs, custom illustrated mood selector with color halos, vintage-polaroid date picker, drag-and-drop image upload, real voice recorder with live waveform (Web Audio + MediaRecorder).
- 💎 **Sealing animation** — Submitting a capsule triggers a GSAP timeline: a luminous core forms, rings expand outward, the core implodes, *"sealed"* breathes into existence.
- 🖼️ **Memory gallery** — Masonry grid of capsules, each card glowing in its mood color. Locked capsules blur until their unlock date.
- 🌈 **Mood-based environmental FX** — Open any memory and the modal fills with weather: petals (love), rain (melancholy), dust motes (nostalgia), fireflies (hope), warm light rays (joy), sparkles (wonder).
- ⏳ **3D time travel** — Drag the scrubber and your memories slide forward and back on a perspective-skewed filmstrip, scaling and blurring as they recede.
- 🔒 **Lock until** — Seal a capsule for your future self, with a live countdown. Locked content stays sealed until the unlock date.
- 🔗 **Shareable links** — Each memory gets a `#memory=ID` deep link; tap Share for native share sheet on mobile or clipboard copy on desktop.
- 🎵 **Spotify integration** — A floating music widget plays *Dark Horse* by Katy Perry (legit Spotify embed). Tap to set the mood.
- 🎯 **CTA orb attraction** — On every page, the floating orbs gently gravitate toward the page's primary call-to-action, drawing your eye there organically.
- 🤏 **Pinch + scroll navigation** — Pinch to drift between pages on touch devices. Scroll-snap on desktop. Arrow keys, Page Up/Down, Home/End all work for accessibility.
- 🔐 **100% private** — Everything lives in `localStorage`. No backend. No tracking. No accounts.

---

## 🚀 Quick start

It's a static site. Three files, zero build step.

### Option A — just open it

Double-click `index.html`. Works in any modern browser.

> ⚠️ The voice recorder needs `http://` or `https://` — won't work on `file://`. Use Option B for the full experience.

### Option B — serve it locally

```bash
# Python (works on macOS, Linux, WSL, anything)
python3 -m http.server 8000

# OR Node
npx serve .
```

Then open **http://localhost:8000**.

---

## 📂 Structure

```
echoes-of-you/
├── index.html      ← Markup + inline Tailwind config + Spotify embed
├── styles.css      ← Custom CSS (themes, glassmorphism, FX, page system)
├── app.js          ← Canvas orbs, page system, form, gallery, modal, timeline
└── README.md
```

No `package.json`. No `node_modules`. No build pipeline. It just runs.

---

## 🎨 Make it yours

Three quick customization points for your own version:

### 1. The hero copy

In `index.html`, search for `typed-line`. Edit the headline directly. For the cycling phrases, open `app.js` and find the `phrases` array inside `initTyping`:

```js
const phrases = [
  'that stay yours',
  'that outlive feeds',
  'that wait patiently',
  'that find you back',
];
```

### 2. The color themes

In `styles.css`, scroll to the `body.theme-navy { ... }`, `theme-orange { ... }`, etc. blocks. Each theme defines a CSS variable palette and a body background gradient. Swap the hex codes to your own palette and the orbs, glows, buttons, and atmospheres will all follow.

### 3. The music

In `index.html`, find the Spotify iframe and replace the track ID:

```html
src="https://open.spotify.com/embed/track/YOUR_TRACK_ID?..."
```

Get the track ID from any Spotify share link — it's the alphanumeric chunk after `/track/`.

---

## 🛠️ Tech

- **Tailwind CSS** via Play CDN (zero config)
- **GSAP 3** for the sealing animation, hero reveal, page transitions
- **Vanilla JS** — no framework, no bundler, ~1500 lines in a single file
- **Web APIs** — Canvas 2D, Web Audio + MediaRecorder, Drag-and-Drop, Web Share, localStorage, scroll-snap, touch events

---

## 🎯 Design philosophy

| Element | Choice | Why |
|---|---|---|
| Display | **Instrument Serif** (italic emphasis) | Editorial warmth, handwritten softness. Intimate, not techy. |
| Body | **Manrope** | Geometric sans with personality. Readable but characterful. |
| Texture | SVG fractal-noise grain at 7% opacity, overlay blend | Anti-generic-AI sheen. Adds film-like atmosphere. |
| Motion | GSAP for orchestrated timelines, vanilla rAF for the canvas | 60fps everywhere; canvas handles the dozens of orbs. |
| Navigation | Scroll-snap + pinch hybrid | Discoverable on desktop, magical on touch. Keyboard works too. |
| Theme transitions | CSS variable overrides, 0.9s ease | Whole world fades to a new palette as you change pages. |

---

## ⌨️ Keyboard shortcuts

| Key | Action |
|---|---|
| `↓` / `Page Down` | Next page |
| `↑` / `Page Up` | Previous page |
| `Home` | Jump to page 1 |
| `End` | Jump to page 4 |
| `Esc` | Close any open memory |

---

## 🔒 Privacy

All capsules — text, images, voice notes — are stored only in your browser's `localStorage`. Clearing site data deletes everything. Nothing leaves your device.

> Storage is roughly 5–10 MB depending on browser. Voice notes and images are base64-encoded and count against this. If you fill it up, the app warns you.

---

## ♿ Accessibility

- Semantic landmarks (`<nav>`, `<section>`, `<main>`)
- ARIA labels on all icon-only buttons
- Focus states preserved on all interactive elements
- Modal uses `role="dialog"` and `aria-modal`
- Honors `prefers-reduced-motion` (animations collapse to instant)
- Pinch-only navigation always has scroll/keyboard fallbacks

---

## 🌅 A note from the maker

Built as a love letter to small forevers — the kind of moments you didn't think to photograph but couldn't bear to lose. Use it for the ones that matter to you.

If you fork or remix this, I'd love to see what you build.

---

## 📜 License

MIT — do whatever you want with it. Attribution appreciated but not required.
