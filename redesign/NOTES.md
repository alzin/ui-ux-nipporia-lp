# Nipporia redesign: "motion" direction (fourth direction)

Branch: `claude/redesign-motion-0615f3`. It is committed but not pushed, merged or deployed.

Preview (production build):

```
npm install
npm run build
npx next start -p 3104
```

Open http://localhost:3104/ja. Stop any `next dev` running in this worktree before `npm run build`. A dev server's `.next` folder makes the build fail with misleading `next/font/google` "Module not found" errors.

The three concepts are:

| Concept | URL | Notes |
|---|---|---|
| **A · 粒の漢字 / Living Kanji** | `/ja` (also `/en`, `/ar`) | Default home |
| **B · 一枚の地図 / One Map** | `/ja/concept/map` | `noindex` comparison page |
| **C · 変わる判子 / The Shifting Seal** | `/ja/concept/seal` | `noindex` comparison page |

A small "デザイン案 A / B / C" pill at the bottom of each home page switches between them. It is there for the owner's comparison only and should be removed when one concept is chosen.

**Screenshots** are in `redesign/after/` (84 JPEGs, taken from the production build on 2026-12-01). File names follow `{concept}_{lang}_{desktop|phone}[_reduced]_{place}.jpg`.

- Each concept is shot in ja and ar, on desktop (1440×900) and phone (390×844). The places are the hero, two stage stations, Works, Now and Contact.
- The en pages have desktop shots of the hero and one station only.
- Each concept has a reduced-motion shot.

`redesign/after/checks.json` records the horizontal-scroll check for every shot. None scrolls sideways, and no page threw an error.

**Motion:**

- **Frame strips** (8 frames across the whole stage, ja, desktop and phone) are committed in `redesign/after/motion/*_strip.jpg`.
- **Screen recordings** of the same scroll, ending with a tap, are in `redesign/after/motion/*.webm`. They are about 21 MB in total, so they are git-ignored and kept only in this worktree.

---

## 1. The reference, and the idea we took

Reference: https://www.grasshopper.co.jp. I studied it in Playwright (Chrome) at 1440×900 and 390×844 on 2026-12-01. My captures are in `redesign/references/grasshopper/`, which is git-ignored because the repo is public.

**How it moves**

- **One giant poster as the whole page.** The home page is a single hand-made collage, about 3690×6852 px. It sits inside a full-screen `div#camera` with `overflow: scroll`. There is no canvas and no WebGL; everything is images and CSS.
- **A camera that glides between stations.** Each wheel tick or swipe steps an index from 1 to 7. jQuery mousewheel plus GSAP 3 `ScrollToPlugin` then tweens the camera's `scrollLeft` and `scrollTop` to centre the next station, diagonally across the poster, in about 1 s with Power3/Expo in-out easing. Native scrolling is blocked (`preventDefault` on wheel and touchmove).
- **Intro.** A "Now Loading" screen, then after about 2 s an Expo glide onto station 1.
- **Arrival reveals.** When the camera lands, the station gets a `js-show` class that fires CSS keyframe "sticker" animations. A sticker zooms in from 10× and settles, a character jumps along an arc and then keeps hopping, objects bob, flowers rotate in steps. Each station has a tilted label button that opens a full-screen detail overlay.
- **Hover and cursor.** Opacity changes only. There is no custom cursor.
- **How the motion carries the brand.** The brand is the world itself. Travelling through one hand-made, loud collage tells you "game studio with attitude" before you read a word.
- **What we did not want to copy.** Scroll hijacking is hard on keyboard, screen-reader and trackpad users. Content that lives only in images can't be read by search engines or assistive tech.

**The idea we kept:** *one world, a camera that travels through it, and something that comes alive when you arrive.* No text, image, colour, layout or code from the site was used.

## 2. Three takes on that idea

All three use **native scroll** (a tall section with a sticky viewport; nothing is prevented), keep every word in the DOM, and switch to a designed still version under `prefers-reduced-motion`. The still version is a five-card grid with each field's picture, and its intro text says the fields are shown still instead of asking the visitor to scroll or touch.

### A · 粒の漢字 / Living Kanji (recommended)

- The wordmark's two square i-dots are the seed. When the stage comes into view, about 7,000 particles (2,600 on phones) burst out of those two squares.
- As you scroll, they form one kanji per field: 遊 (game), 知 (AI), 網 (web), 掌 (mobile), 届 (marketing). Each kanji is sampled from Zen Kaku Gothic New Black on an offscreen canvas.
- Each kanji then rebuilds into the shape of the work:
  - game: a pixel creature that hops
  - AI: a node graph with a pulse travelling along its links
  - web: a wireframe globe that spins in 3D
  - mobile: a phone with UI cards
  - marketing: rings rippling outward
- The cursor or a finger pushes particles away, and they spring back. A tap or click makes them burst. It plays like a small toy, the way the reference's stickers do.
- **Technique:** plain WebGL 1 with no library (`src/lib/motion/particles/`).
  - Each particle has a "from" and a "to" target. The vertex shader blends them with a per-particle stagger and a curl mid-flight, then adds each shape's own motion: hop, think, spin (3D rotation with perspective), float or ripple.
  - The pointer push is stateless in the shader, which is why particles "spring back" for free.
  - Buffers are only re-uploaded when the scroll crosses into a new pair of shapes.
- **Performance:**
  - The engine is dynamically imported only when the stage is about to enter the viewport.
  - It pauses when off-screen or when the tab is hidden.
  - DPR is capped at 1.6 (1.25 on phones).
  - A static poster (the kanji plus its field glyph) holds the space, so there is no layout shift. It stays if WebGL is unavailable.

### B · 一枚の地図 / One Map

- One original illustrated town on a 2400×1600 world with five districts: Arcade Street (game), Lab Hill (AI), Signal Tower (web), The Pier (mobile) and The Square (marketing).
- As you scroll, a camera (a CSS `transform` on the world) travels district to district. It "lifts" (zooms out) mid-journey and lands on the next district, where a kanji and district-name sticker pops in along with a sticker of the field's glyph. A yellow pixel walks the road (SVG `getPointAtLength`). At the end the camera pulls back to show the whole town.
- This is the closest to the reference's mechanism, but scroll-linked rather than step-hijacked, and the district buttons are real buttons.
- The district illustrations were made with ChatGPT (see §5). The roads, grid, token and stickers are SVG and CSS.

### C · 変わる判子 / The Shifting Seal

- The quiet option. The new seal mark (an ink square with a paper "n" and a yellow pixel) is the only thing that moves.
- It is built from 16 rectangles. Each field is the same 16 rectangles moved, resized and recoloured, so framer-motion tweens one into the next:
  - an 8-bit creature that keeps hopping
  - a node graph whose links draw in and whose hot node blinks
  - a browser window
  - a phone
  - concentric rings that keep pulsing outward
- Pressing the seal gives it a small "stamp" squash.
- It is sticky beside the text on desktop and becomes a sticky strip with the current kanji on phones.

## 3. Design system

| Token | Hex | Use |
|---|---|---|
| 和紙 paper | `#F4F1EA` | page ground, text on ink |
| paper-2 | `#E8E3D7` | the "Now" band |
| 墨 ink | `#121212` | text, header, the dark stage, footer |
| ink-2 | `#24221F` | dividers and cards on ink |
| 菜の花 nano | `#FFD21F` | the one accent: particles, pixels, the seal, CTAs, the contact band |
| mute | `#5C5850` | secondary text on paper |
| mute-dark | `#A8A398` | secondary text on ink |

Contrast (WCAG 2.x, computed):

| Pair | Ratio |
|---|---|
| ink / paper | 16.61 |
| paper / ink-2 | 14.07 |
| ink / nano | 12.93 |
| paper at 85% / ink | 12.15 |
| paper at 70% / ink (inactive buttons) | 8.45 |
| mute-dark / ink | 7.46 |
| mute / paper | 6.28 |
| mute / paper-2 | 5.53 |
| mute / nano | 4.88 |

Every text pair meets AA. Yellow is never used for text on paper.

**Type** (all OFL, via `next/font`):

- **Zen Kaku Gothic New** 400/700/900: Japanese display and the particle glyph source.
- **Noto Sans JP**: body text (already used by the site).
- **Noto Sans Arabic**: Arabic (already used by the site).
- **Unbounded** 500/700: Latin eyebrows and labels.

**Wordmark and seal** (`src/components/motion/Brand.tsx`, plus static copies in `public/brand/`):

- The wordmark is "nipporia" in lowercase, hand-built from monoline strokes on a 9-unit grid.
- The two i-dots are square yellow pixels. The pixel is the system's unit: particles are square, the seal has one pixel, and B's walking token is one too.
- On hover the two pixels hop.
- The seal is the ink square with a paper "n".
- None of this uses the old logo or the purple/cyan colours.

**Motion rules:**

- one signature motif per page (the stage); everything else is a quiet rise-in
- headline characters rise one after another (CSS only)
- `prefers-reduced-motion` turns every animation into a designed still
- no scroll hijacking anywhere

## 4. Content and sources

Copy is in `src/i18n/motion/{ja,en,ar}.ts`. The Japanese was reviewed with /humanizer-ja: I removed 「一方で」 and a decorative tag line after a statistic, and stopped every list being exactly three items.

**Works** shows only these three projects, described from what each public page shows (visited as a visitor on 2026-12-01, with no sign-in and no analytics or ads accounts):

- **Kanji Dash** (https://kanji.nipporia.com). The site calls itself "Kanji Dash". It has a five-highways journey map from JLPT N5 to N2, forest-run stages, falling-word puzzles and writing practice.
- **Nipporia AI Academy** (https://academy.nipporia.com/claude-code). It has 4 courses with 56 lessons, about 30% of each course free without sign-up, subtitles on every lesson, a community, and a ¥4,980/month membership (the price is not quoted on our site). The LMS internals were not viewed.
- **Hadis** (https://mac-hadis.com). A buyback site for used machinery and power tools: an item list, the buyback steps, and quotes by phone, email or LINE.

**Trend figures:** each one was opened and checked on its source page on 2026-12-01.

| On the site | Source | Date |
|---|---|---|
| 86.4% of Japanese companies use generative AI in some work. The base excludes 「わからない」, and the site says so. | 総務省『令和8年版 情報通信白書』 https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/html/nd121130.html | 2026 |
| 3.9% list 「売上や利益が向上した」 among the effects of AI adoption (91.6% list efficiency). The figures are about AI adoption in general, so the copy says "AI". | IPA「DX動向2026」 press release PDF https://www.ipa.go.jp/pressrelease/2026/rcu1hd0000016yh4-att/press20260716.pdf (図表7) | 2026-07-16 |
| WebGPU is supported in Chrome, Edge, Firefox and Safari. Support varies by OS and version, and the copy says so. | web.dev https://web.dev/blog/webgpu-supported-major-browsers | 2025-11-25 |
| Japan's 2025 game content market was ¥2兆5885億, up 8.0%. | ファミ通ゲーム白書2026 https://www.famitsu.com/article/202608/83758 | 2026-08-06 |
| 91.8% of households own a smartphone, and TV ownership is now below it. | 総務省「令和7年 通信利用動向調査」 https://www.soumu.go.jp/menu_news/s-news/01tsushin02_02000183.html (PDF 001074767) | 2026-05-29 |
| Internet ads were 50.2% of Japan's total ad spend in 2025, the first time over half. | 電通「2025年 日本の広告費」 https://www.dentsu.co.jp/news/release/2026/0305-011003.html | 2026-03-05 |

The "Now" section carries a note that these are the sources' figures, not Nipporia results. There are no guarantees, no "No.1" claims and no invented numbers. 「相談は無料」 matches the free consultation already offered on the live site.

## 5. Images: source and licence

| File | Source | Licence / rights |
|---|---|---|
| `public/images/motion/district-*.webp` (5) | Generated with ChatGPT on the owner's account, in a new chat ("Write District Illustrations") in a new tab I opened and closed. The prompts asked for an original isometric flat-vector style: ink outlines, paper ground, one yellow accent, no text, no people, not based on any existing game, brand or artist. | AI output belongs to the account holder under OpenAI's terms. The 1254 px PNGs were saved from the chat, the flat beige background was removed (flood fill from the edges) so each district sits on the map grid, and they were downscaled to 900 px WebP (about 90 KB each). A sixth image, a first style test (a plaza with a fountain), was not used. |
| `public/images/motion/work-kanji-dash.webp` | Headless screenshot of https://kanji.nipporia.com as a public visitor | Nipporia's own product |
| `public/images/motion/work-ai-academy.webp` | Headless screenshot of https://academy.nipporia.com/claude-code as a public visitor | Nipporia's own product |
| `public/images/motion/work-mac-hadis.webp` | Headless screenshot of https://mac-hadis.com as a public visitor | Client site; see owner checks |
| Wordmark, seal, field glyphs, particle shapes | Drawn in code for this branch | Nipporia's own |

## 6. Japanese design references (designmark)

Ideas only; no logos, copy, photos or layouts were used. The full DESIGN.md files are in `redesign/references/designmark/` (git-ignored).

| ID | What we took |
|---|---|
| xd-cca5cfaf (illustrated festival guide LP) | An illustrated map as navigation; hand-made, dense and friendly. This fed concept B. |
| xd-8ffd4841 (yellow × navy block-illustration B2B LP) | Yellow as a confident brand colour against near-black, with block shapes; it stays trustworthy for B2B. |
| pk-restaurant-wafu (pattern pack) | A washi ground with sumi-black bands as the base of a calm Japanese page. |
| pk-entertainment-pop (pattern pack) | Energy from one bright accent and black bands rather than many colours. |

Uses a pattern pack from designmark (XECIN Inc.), CC BY 4.0.

## 7. What changed in the code

- **New:**
  - `src/components/motion/` (Header, Footer, Brand, FieldGlyph, HomeShell, sections, and the stages for A, B and C)
  - `src/lib/motion/` (hooks, shared shape data, and the particle engine)
  - `src/i18n/motion/` (copy in ja, en and ar)
  - `src/styles/motion.css`
  - `public/brand/` (the wordmark for light and dark grounds, and the seal, as SVG)
  - `public/images/motion/` (the 5 district illustrations and the 3 Works screenshots)
- **Checks:** `npm run build` and `tsc --noEmit` pass. The production preview runs with `npx next start -p 3104`.
- **Routes:** `/[lang]` now renders concept A. `/[lang]/concept/map` and `/[lang]/concept/seal` are new and set to `noindex`.
- **Layout:**
  - The new header and footer replace the old ones on every page.
  - FloatingSocial and StickyCTA are removed from the layout; the social links are in the footer.
  - GTM is unchanged.
- **Theme:** new Tailwind tokens were added; old tokens are kept, so blog, legal and business-overview still render. The body background is now paper instead of the lavender gradient.
- **Contact:** the form reuses `useFormHandler` with the existing `/api/send-email` handler. **It was never submitted while testing.**
- **Fonts:** Zen Kaku Gothic New and Unbounded were added.
- **Unchanged:** the old home components remain in the repo but are unused.

## 8. Owner checks

1. **Pick a concept:** A, B or C. After that, delete the other two stages, the `/concept/*` routes and the switcher pill.
2. **The five kanji:** 遊・知・網・掌・届. 掌 (palm) for mobile and 網 (net) for web are the least obvious; please confirm they read well to you.
3. **Arabic copy** was written for this branch; please have a native reader check it.
4. **Hadis:** please confirm the client is happy to have a screenshot shown, and that "website" is the right description of Nipporia's role.
5. **Kanji Dash naming:** the live site says "Kanji Dash", and so does our copy.
6. **"相談は無料":** kept from the live site. Remove it if it no longer applies.
7. **Legal pages** (privacy, terms, commercial disclosure) were not rewritten for the new services.
8. **Old pages** (blogs, business overview, legal, templates) keep their old layouts with the new header and footer. Some still use purple accents.
9. **ChatGPT district images:** check they are acceptable to publish. The arcade's pixel creature is an original prompt, but please look at it yourself.
10. The **concept switcher pill** is for comparison only.
