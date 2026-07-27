# PROJECT SPEC: Ousman Computer Institute — 3D Animated Website
### Antigravity-ready build document — feed this file directly into the IDE

---

## 0. PROJECT SUMMARY

Build a **3D animated, dynamic marketing website** for a real computer training institute, to be used as a live sales demo. The site must feel like it belongs to a computer/tech education brand — not a generic agency template — and must load fast enough to demo on a phone in front of a client.

**Client data (use exactly, do not invent):**
- Name: Ousman Computer Institute
- Location: Thyagaraja St, Yanam, Puducherry 533464
- Phone: +91 81439 40005
- Rating: 4.9★ (194 Google reviews)
- Hours: 6 AM – 8 PM
- Google Maps: `https://www.google.com/maps/search/?api=1&query=OUSMAN%20COMPUTER%20INSTITUTE&query_place_id=ChIJE-6mEXUfODoRQzeGyWguxG8`

---

## 1. TECH STACK (lock these in, do not deviate)

| Layer | Choice | Why |
|---|---|---|
| Framework | React + Vite | Fast dev server, instant hot reload for live demo tweaks |
| Styling | Tailwind CSS | Utility-first, fast iteration |
| Components | shadcn/ui | For forms, buttons, cards — consistent with your existing stack |
| 3D Engine | **React Three Fiber** + `@react-three/drei` | React-native Three.js bindings, handles the 3D scene declaratively |
| Scroll Animation | **Framer Motion** + `@react-three/drei`'s `ScrollControls` | Scroll-triggered reveals and camera movement |
| Icons | lucide-react | Matches shadcn ecosystem |
| Fonts | Self-hosted via `@fontsource` (see Section 3) | No FOUT, no external font-loading lag |
| Deployment target | Static build (Vite build → any static host) | Needs to run instantly on phone with no backend dependency for the demo |

**Performance rule:** the 3D scene must degrade gracefully — detect low-end devices (`navigator.hardwareConcurrency` or a simple FPS check) and fall back to a static gradient/image hero if needed. A laggy demo kills the pitch faster than no 3D at all.

---

## 2. DESIGN BRAINSTORM (token system — locked before build)

### Concept
Most "computer institute" sites default to generic blue-corporate-stock-photo templates. We're avoiding that. The design language should feel like **the inside of a well-built machine**: precise, dark, glowing circuitry — because that's literally the subject matter this institute teaches. This also visually signals "this institute is modern and technical" before a single word is read.

### Color — 5 named tokens
| Token | Hex | Use |
|---|---|---|
| `void` | `#0A0C10` | Base background, near-black but not pure black |
| `circuit-teal` | `#3DD6C4` | Primary glow accent — used on 3D traces, active states, key stats |
| `signal-violet` | `#8B7CF6` | Secondary accent — used sparingly for depth/contrast in 3D lighting and gradients |
| `paper` | `#EDEFF3` | Primary text on dark background |
| `dim-slate` | `#6B7280` | Secondary/muted text, captions |

Avoid pure acid-green or vermilion-on-black (overused AI-default combo) — teal + violet dual-accent is the deliberate departure.

### Type — 3 roles
| Role | Typeface | Use |
|---|---|---|
| Display | **Space Grotesk** (Bold/Medium) | Headlines — geometric, technical, slightly unconventional |
| Body | **Inter** | Paragraphs, nav, form labels — maximum readability |
| Utility/Mono | **JetBrains Mono** | Stats, course codes, the "typed terminal" effect, badges |

### Layout concept
A single-page scroll experience where the 3D scene is **anchored to the viewport** (not a boxed hero banner) and evolves as the user scrolls — the circuit/network model reacts to scroll position, connecting new "nodes" that correspond to each section (Courses, Results, Enroll). This makes the 3D functional, not decorative.

```
[ STICKY 3D CANVAS — full viewport, persists behind/beside content ]
   ↓ scroll
[ HERO text overlays canvas ]
   ↓ scroll — camera drifts, one new circuit node lights up
[ WHY US strip ]
   ↓ scroll — more nodes connect
[ COURSES grid ]
   ↓ scroll
[ STUDENT PORTAL preview ]
   ↓ scroll
[ REVIEWS ]
   ↓ scroll — nodes fully connected into a completed network shape
[ ENROLL FORM + MAP ]
[ FOOTER ]
```

### Signature element (the one thing this site is remembered by)
**"The Network Boot Sequence"** — on page load, a 3D particle network resembling a circuit board assembles itself node by node with a terminal-style typing readout (`> initializing institute_network...`), then settles into an ambient, slowly-rotating constellation that persists as the scroll backdrop for the whole page. Each major section "activates" one cluster of nodes with a teal pulse as it scrolls into view. This ties the 3D novelty directly to the institute's subject matter (computers/networks) instead of using 3D for decoration alone.

---

## 3. FONTS — EXACT PACKAGES

```bash
npm install @fontsource/space-grotesk @fontsource/inter @fontsource/jetbrains-mono
```

Import in `main.tsx`:
```ts
import '@fontsource/space-grotesk/700.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/jetbrains-mono/500.css';
```

---

## 4. PAGE STRUCTURE — BUILD IN THIS EXACT ORDER

### Section 1 — Hero (3D Network Boot Sequence)
- Full-viewport `<Canvas>` (React Three Fiber) with the particle-network signature element
- On mount: nodes animate in over ~1.5s, terminal-style text types out: `> OUSMAN_COMPUTER_INSTITUTE.init()` then resolves to the real headline
- Headline (Space Grotesk, large): "Yanam's Trusted Computer Training Institute"
- Subhead (Inter): "4.9★ rated · 194 students trained and counting"
- Live rating badge — pull real 4.9★ / 194 reviews, styled as a glowing chip
- Primary CTA: "Call Now" (click-to-tel `+91 81439 40005`) — teal filled button
- Secondary CTA: "WhatsApp Us" — outline button
- Both CTAs pinned/duplicated as a floating mobile bottom bar (persists on scroll)

### Section 2 — Why Choose Us (stat strip)
- 4-column (2-column on mobile) stat cards, each with a JetBrains Mono counter that animates up on scroll-into-view (e.g., `194+` reviews, `6AM–8PM` hours, `X+` years, `100%` certified)
- As this section enters viewport, one cluster of the background 3D network pulses teal to "acknowledge" it

### Section 3 — Courses Offered
- Grid of course cards (Tally, MS Office, DCA, Web Design, Programming Basics, Typing — placeholder list, editable)
- Each card: hover triggers a subtle 3D tilt (use `@react-three/drei`'s tilt or a CSS 3D transform — pick CSS transform for perf if the card grid isn't inside the canvas)
- Each card shows: course name, duration, "Enroll Now" → scrolls to Section 6 form pre-filled with course name

### Section 4 — Student Portal Preview (the pain-point hook)
- Mockup UI panel (not a real backend for the demo) showing: fee status, attendance %, next class timing
- Framed inside a subtle 3D "monitor" or "device frame" model — reinforces "you're building them a digital system," not just a webpage
- Caption: "Every student's fees and attendance — tracked automatically, visible anytime. No more registers."

### Section 5 — Google Reviews
- 3–5 real reviews (screenshot-styled cards, Inter body text, JetBrains Mono for star rating)
- Section header ties back to hero stat: "Here's what those 194 reviews are saying"

### Section 6 — Enroll / Contact Form
- Fields: Name, Phone, Course Interested (dropdown, pre-fillable from Section 3), Preferred Batch Time
- Submit routes to WhatsApp deep link (`https://wa.me/918143940005?text=...`) prefilled with form data — no backend needed for the demo
- Embedded Google Map using the real place: institute location + "Get Directions" button

### Section 7 — Footer
- Address, phone, hours restated
- Quick links to each section (anchor nav)
- Small credit line

---

## 5. 3D SCENE — TECHNICAL NOTES FOR ANTIGRAVITY

- Component: `<NetworkBackdrop />` — a single persistent `<Canvas>` mounted at the app root, `position: fixed`, `z-index: 0`, all page content sits in normal flow above it with transparent section backgrounds so the canvas shows through
- Use `<Points>` from drei for the node particles + custom `<Line>` segments for connections (avoid full physics simulation — keep it lightweight, precomputed node positions with gentle `useFrame` rotation/drift only)
- Scroll-sync: use `useScroll` from drei's `ScrollControls`, or simpler — a plain `window.scroll` listener mapped to section index, to trigger per-section node pulse (drive via React state, not re-mounting the canvas)
- Mobile fallback: if `window.innerWidth < 480` or low `devicePixelRatio` performance detected, reduce particle count by ~70% and disable camera drift, keep only the pulse-on-scroll effect
- Respect `prefers-reduced-motion`: if set, skip the boot animation and camera drift entirely; show the network in its final settled state immediately

---

## 6. FOLDER STRUCTURE (for Antigravity to scaffold)

```
ousman-institute/
├── src/
│   ├── components/
│   │   ├── three/
│   │   │   ├── NetworkBackdrop.tsx      # the signature 3D scene
│   │   │   └── nodeData.ts              # precomputed node positions/clusters per section
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── WhyUs.tsx
│   │   │   ├── Courses.tsx
│   │   │   ├── StudentPortalPreview.tsx
│   │   │   ├── Reviews.tsx
│   │   │   ├── EnrollForm.tsx
│   │   │   └── Footer.tsx
│   │   ├── ui/                          # shadcn components
│   │   └── MobileCtaBar.tsx
│   ├── data/
│   │   └── institute.ts                 # all real client data (name, phone, hours, reviews, place_id) — single source of truth
│   ├── lib/
│   │   └── whatsapp.ts                  # builds the wa.me deep link from form state
│   ├── App.tsx
│   └── main.tsx
├── tailwind.config.ts                   # register the 5 color tokens + 3 font families here
└── index.html
```

---

## 7. BUILD PHASES (checklist — build and demo-test in this order)

- [ ] **Phase 1 — Scaffold:** Vite + React + Tailwind + shadcn init, install fonts and R3F deps, set up `tailwind.config.ts` with the token colors/fonts
- [ ] **Phase 2 — Data layer:** create `data/institute.ts` with all real client info locked in one place
- [ ] **Phase 3 — 3D signature scene:** build `NetworkBackdrop.tsx` static (no scroll sync yet), tune particle count/colors, confirm it runs smoothly on your phone
- [ ] **Phase 4 — Hero + boot sequence:** typing terminal effect, CTA buttons, mobile CTA bar
- [ ] **Phase 5 — Content sections:** Why Us → Courses → Student Portal Preview → Reviews, in order
- [ ] **Phase 6 — Scroll-sync the 3D scene:** wire section visibility to node pulse clusters
- [ ] **Phase 7 — Enroll form + WhatsApp deep link + Google Map embed**
- [ ] **Phase 8 — Footer + anchor nav**
- [ ] **Phase 9 — Performance pass:** test on an actual low-end Android phone, confirm mobile fallback triggers correctly, check `prefers-reduced-motion`
- [ ] **Phase 10 — Demo rehearsal:** load the live build, time how long the boot sequence takes (should resolve to legible content in under 2 seconds), confirm click-to-call and WhatsApp buttons work on a real device

---

## 8. DEMO-DAY NOTE

The 3D scene should support the pitch, not distract from it. In the actual client meeting, let the boot sequence play once at the start (it's the "wow" moment), then keep the conversation on the content — courses, fees, and the student portal pain-point — since that's what actually closes the sale. The animation earns you 10 seconds of attention; the manual-fee-tracking pain point closes the deal.
