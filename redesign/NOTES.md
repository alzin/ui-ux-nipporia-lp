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
| **A · 粒のかたち / Living Particles** (was 粒の漢字 / Living Kanji until round 3) | `/ja` (also `/en`, `/ar`) | Default home |
| **B · 一枚の地図 / One Map** | `/ja/concept/map` | Display style 「地図」; canonical points at `/ja` (see §0b) |
| **C · 変わる判子 / The Shifting Seal** | `/ja/concept/seal` | Display style 「判子」; canonical points at `/ja` (see §0b) |

Since round 4, A, B and C are a visitor feature, not a comparison: 「表示スタイル: 粒 / 地図 / 判子」 sits at the bottom of each home page and in the footer of every page, and the choice is remembered (§0b).

**Screenshots** are in `redesign/after/` (84 JPEGs, taken from the production build on 2026-12-01). File names follow `{concept}_{lang}_{desktop|phone}[_reduced]_{place}.jpg`.

- Each concept is shot in ja and ar, on desktop (1440×900) and phone (390×844). The places are the hero, two stage stations, Works, Now and Contact.
- The en pages have desktop shots of the hero and one station only.
- Each concept has a reduced-motion shot.

`redesign/after/checks.json` records the horizontal-scroll check for every shot. None scrolls sideways, and no page threw an error.

**Motion:**

- **Frame strips** (8 frames across the whole stage, ja, desktop and phone) are committed in `redesign/after/motion/*_strip.jpg`.
- **Screen recordings** of the same scroll, ending with a tap, are in `redesign/after/motion/*.webm`. They are about 21 MB in total, so they are git-ignored and kept only in this worktree.

---

## 0d. Round 7 (2026-12-01): legal and company pages as editorial pages, not spreadsheets

The owner said 特定商取引法 still looked like the old design (a heavy boxed grid, a grey label column, left of centre, prices as loose lines). The layout of 特定商取引法, 利用規約, プライバシーポリシー and 事業概要 is redone in ja, en and ar. **No wording, price or date changed**: a script checks that every body string in the translations is still on each rendered page (342/342; the only strings not in the body are the `metadataDescription` meta texts, as before).

- **Hero and column:** every page uses the same dark hero as the other inner pages (back link or breadcrumb, eyebrow, title), aligned to one centred reading column (`READING_COLUMN`, 66rem). The legal pages show 制定日 and 最終更新日 neatly under the title.
- **Definition list** (`InfoList`): a real `dl` with `dt`/`dd`. Hairline rules between rows, no outer box, the label as a small bold caption with the yellow pixel, a fixed 13rem label column on desktop, and the label stacked above the value on phones.
- **サービス提供価格:** four separate price cards: 初期制作費用; 月額サポート費用 with Basic, Growth and Enterprise as three compact tiles; Website Care; and software development (個別見積り). The amount is set large and the rest of the line (/月, （税込）) stays visible beside it. The layout is derived from the existing lines (【…】/[…] lines start a block, "Basic: …" lines become tiles), so the text is the translations' text.
- **Lists** (追加費用, 支払方法, 推奨ブラウザ) use the site's square bullets. 支払時期 and 返品・キャンセル are small sub-headed blocks side by side. The email address is a mailto link.
- **利用規約 / プライバシーポリシー:** an article column of about 42rem (roughly 40 Japanese characters a line) with strict line breaking. Each 第N条 / numbered section is an `h2` with an id and a "#" link that appears on hover or keyboard focus. Desktop has a sticky table of contents; phones and tablets have a collapsible 目次 (`details`).
- **事業概要:** the same definition list; 事業内容 is a two-column list.
- **Print:** header, footer, contents and the "#" links are hidden; the hero prints black on white; rows and price cards avoid page breaks. Sample PDFs: `redesign/after/round7/ja-{commerce-disclosure,terms-of-service}-print.pdf`.
- New UI strings (ja/en/ar): `legal.toc` (目次) and `legal.anchor` (この項目へのリンク) in `src/i18n/motion/*.ts`.

**Screenshots** (`redesign/after/round7/`): every page in ja and ar at 1920×957 and 390×844, full page. `checks.json` (22/22): no sideways scroll, hero visible, column centred, `dl`/`dt`/`dd` pairs, every contents link resolves, no page errors, and print mode hides the header and footer.

## 0c. Round 5 (2026-12-01): no figures on service pages, odd grids, palette scrollbars, a new blog cover, the 7-field business overview

What the owner asked for after checking round 4 (`f05876d`), and what changed:

- **The 「NOW / いまの数字」 block is gone from all 21 service pages** (7 fields × ja/en/ar). The now-unused copy and types went with it: `now` (label, sourceLabel, note, items), the `Fact` type and `services.nowLabel` in `src/i18n/motion/{types,ja,en,ar}.ts`. No page shows a market figure any more (§4).
- **「できること」 with an odd number of cards** (drone and robotics have 5): the last card now spans both columns on desktop, so there is no empty black cell. The grid is ruled with borders instead of a 1px ink gap behind the cards, so a card that is still fading in shows paper behind it, never grey.
- **Cards stuck half-revealed:** the calm and still rules for `.np-reveal` never matched (they were written `html[data-motion] .np-js …`, but `np-js` sits on `<html>` itself). Fixed to `html[data-motion].np-js …` for all 12 rules, so 「動きを止める」 now shows every card at once and calm mode fades without sliding. `useReveal` also runs again on every route change, so moving from one service page to another by link never leaves cards hidden.
- **Purple scrollbars:** `globals.css` had purple/cyan scrollbar rules for every element. They are now ink on paper-2 (`scrollbar-color: #121212 #E8E3D7`, plus matching `::-webkit-scrollbar` rules), which also covers the blog table of contents. A computed-style scan of 15 page types at 1440 and 390 px found no other purple, indigo or violet on screen. The legacy Tailwind keys that still said purple (`primary`, `primary-dark`, `secondary`, `lavender`, two glow keyframes) and `loader.css` were retuned to the palette, so no leftover class can bring it back.
- **Blog cover** for 「開発会社に相談するとき…」: a new illustration in the site's ink/paper/one-yellow style (§5), with no text in the image; the title stays in HTML. One 1200×630 JPG (`development-inquiry-estimate-checklist-cover.jpg`, 88 KB) is the article hero, the blog card (Next re-encodes it) and the OG/Twitter image. The old cyan/navy `development-inquiry-estimate-checklist.webp` was used nowhere else and is deleted.
- **事業概要:** the intro and 事業内容 now describe the seven fields (game, AI, web, mobile apps, digital marketing, drone software, robot software) in ja, en and ar. The name, founding date (2024年4月), representative and address are unchanged. The site-wide default title, description, OG text and keywords were updated to the same seven fields.
- **Doubled titles** (「事業概要 | Nipporia | Nipporia」): the layout template already adds ` | Nipporia`, but several page titles carried it too (business overview, privacy, terms, commerce, templates, and the service pages). The suffix is gone from those strings; the concept pages use an absolute title. Every page now has `Nipporia` once in its title.
- The changed Japanese went through /humanizer-ja; nothing needed rewriting.
- **Legal text (owner-approved wording, applied verbatim in ja and translated faithfully in en/ar):**
  - 特定商取引法 → サービス提供価格: every existing line stays; added 【Website Care（LP向け保守プラン）】 US$199/月 (matches the Website Care page, $199 USD / month) and 【ゲーム・AI・ドローン・ロボットなどのソフトウェア開発】 内容に応じて個別にお見積りします（見積書に税込金額を記載）.
  - 特定商取引法 → 動作環境: the browser list stays; added 「アプリや機器向けのソフトウェアは、契約時に対応する環境を定めます。」 below it (a new optional `linesAfter` field on the row, rendered by `CommerceTable`).
  - 利用規約 第2条: the list now has the seven fields plus 保守・運用サポート and その他付随するサービス.
  - 最終更新日 on both pages: 2026年12月1日 (§8 #16). Nothing else in the legal text changed, and the privacy policy is untouched.

**Checks** (`redesign/after/round5/checks.json`, 50/50): titles on 17 pages; all 21 service pages (no figure, odd grid spans, every card revealed after scrolling, no page errors); phone without sideways scroll; still and calm modes; client navigation between service pages; scrollbar colours on the page and the TOC; the cover in hero, card, og:image and twitter:image; the old cover gone; the overview copy in ja/en/ar. Screenshots are in `redesign/after/round5/`.

## 0b. Round 4 (2026-12-01): About and FAQ, a real style switcher, every page in the new design

**Home page order** is now hero → fields → works → **Nipporiaについて** → 進め方 → **よくある質問** → contact, in all three styles and in ja, en and ar.

- **Removed: 「NOW / いま、それぞれの分野で起きていること」.** The home section, its nav link 「いま」, the `Now` component and the `now.title` / `now.lead` / `nav.now` copy keys are gone. The seven sourced figures stayed on the service pages until round 5, which removed them too (§0c).
- **Nipporiaについて** (`src/components/motion/sections/AboutFaq.tsx`, copy `studio` in `src/i18n/motion/*.ts`).
  - It uses only facts already on the site: founded April 2024, based in 久喜市, 埼玉県 (事業概要), Japanese and English, a small team from planning to post-launch improvement (hero and 進め方), and AI in our own development plus the Nipporia AI Academy course (Works).
  - There is no team size, award, client count or staff photo.
  - It shows a facts list and links to 事業概要.
  - The studio picture is a ChatGPT illustration (§5) with the caption 「イメージイラストです。実際のオフィスではありません。」
- **よくある質問**: six questions, each answer taken from content the site already has.

  | Question | Where the answer comes from |
  |---|---|
  | Small project / just an idea? | 「相談は無料」 (進め方) and Website Care (US$199/月) |
  | Estimates and pricing | 進め方 step 2, plus the 特定商取引法 page (price ranges, 50% at contract / 50% at delivery), linked |
  | Timeline | 特定商取引法 page: 通常1〜3ヶ月程度 |
  | Japanese and English | business overview and the Website Care page |
  | NDA | Website Care: confidentiality arranged before access; no confidential code or data to outside AI tools without agreement. **Owner check (§8 #2).** |
  | After launch | the monthly plans (Basic / Growth / Enterprise; prices on the 特定商取引法 page), cancellation by the end of the month before, and Website Care |

  - It is a native `<details>/<summary>` accordion, so Tab, Enter and Space work and screen readers announce expanded or collapsed without any script.
- **Each style draws both sections its own way:**
  - **A 粒 (ink):** a slowly drifting field of yellow dots, and the picture assembles from dots as it scrolls in (a CSS mask). The FAQ marker is a 3×3 dot plus that becomes a minus.
  - **B 地図 (paper and map grid):** the picture is a pinned sticker that lands, with a dashed route marching to it. The facts are a numbered map legend, and the FAQ questions are numbered stops on a dashed route whose pin turns yellow when opened.
  - **C 判子 (paper and registry):** an "EST. 2024" seal is stamped onto the picture, and the facts read like a register. Each FAQ question has a faint, tilted seal (the logo's square-in-square, so it does not read as a checkbox) that is stamped yellow when it opens.
  - In calm mode the dots don't drift, the picture and sticker appear by fading, the route doesn't march, the stamp fades in, and answers fade. In still mode everything is in its final place.

**Display style switcher** (`src/components/motion/StyleSwitcher.tsx`, `src/lib/motion/stylePref.ts`)

- **Label and options:** 「表示スタイル: 粒 / 地図 / 判子」 (en *Display style: Particles / Map / Seal*, ar *نمط العرض: جزيئات / خريطة / ختم*). Each option has a small icon and the full concept name as its tooltip.
- **Where it appears:**
  - fixed at the bottom of the home pages while the first screen is in view, on phones too (further down it moves out of the way so it never covers the text, and is made `inert` so Tab skips it)
  - in the footer of every page
  - in the phone menu
- **Accessibility:** it is a `<nav>` named by its visible label, holding a list of links. Each style has its own URL, so it works without script and by keyboard. The style shown carries `aria-current="page"`; in the footer of other pages, the remembered style carries `aria-current="true"`.
- **Remembering the choice:**
  - Picking a style saves it in localStorage `np-style` (in try/catch); picking 粒 clears it. Tested with storage blocked: the switcher still navigates.
  - A small head script (`STYLE_BOOT`) sends a visitor who chose 地図 or 判子 from the bare `/{lang}` URL to their style before anything is drawn, keeping the `#hash`. Visitors without a choice, and search engines, which keep no storage, always get A.
  - Header and footer links, including the wordmark and 実績 / Nipporiaについて / 相談する, point at the remembered style, so moving around the site doesn't bounce.

**Search engines: the safe option.**

- **What I did:**
  - `/[lang]/concept/map` and `/seal` no longer carry `noindex`. Each sets `<link rel="canonical">` to its language's home page (`/ja`, `/en`, `/ar`), and its hreflang links point at the home pages.
  - The concept routes are not in the sitemap.
- **Why:**
  - The three URLs are the same page in three looks. A canonical to the home tells Google to index the home once and fold any links to B or C into it, without duplicate content.
  - `noindex` together with a canonical sends mixed signals, so I dropped `noindex`.
  - Pages stay crawlable, so the canonical can be seen.
- **The layout's default canonical:** this pointed every page, including the service, legal and blog-index pages, at the language home. Each page now sets its own canonical with `src/lib/metadata/pageAlternates.ts`. This existed before this branch; it is fixed here because the new service pages had it too.

**Every page is now in the new design.** Blog index and posts, business overview, privacy, terms, 特定商取引法, templates, 404 (both the `[lang]` and the global one) and the loading state use the same paper, ink and yellow, the same type, header, footer, eyebrow and section bands. All of them have the 「動きを止める」 toggle, which was tested on each.

- **Blog:** an ink header band with the date and tags, and the cover in an ink frame (a title block when a post has no cover).
  - Japanese body at 17px with a line height of 1.95 and a 40em measure.
  - h2 with a rule and a yellow square, h3 with a yellow bar, square bullets, and numbered lists in Unbounded.
  - Tables scroll sideways inside themselves on phones; code blocks are dark and stay left-to-right on `/ar`.
  - The contents list is a sticky box on desktop and a collapsible bar on phones.
  - OG images are unchanged: posts keep theirs, other pages use the site default.
- **Legal pages:** restyled only. Their text comes from the unchanged `src/i18n/translations/*` and `src/content` files, so the wording and meaning are the same.
- **Contact:** there is no separate contact page; contact is the `#contact` section of the home page (unchanged handler, never submitted in tests).
- **Phone fixes found in the screenshots:** the templates grid was 479 px wide on a 390 px phone (a long URL inside a grid item); C's stamp, while waiting to land, poked 10 px past the edge. Both fixed.
- **No purple left** on any rendered page. The purple classes that remain are in the old home components (`src/components/pages/home/**`, `common/sections/Header|Footer`, FloatingSocial, StickyCTA), which no route imports. They can be deleted in a clean-up.

**Website Care** moved from the static `public/website-care.html` into the app as `/[lang]/website-care`, in the new design.

- The wording is the same, sentence for sentence.
- The main text is English on every language route (marked `lang="en"`) and keeps its Japanese section (`lang="ja"`).
- The canonical is `/en/website-care`, which is in the sitemap.
- `/website-care.html` now redirects there (307, `next.config.ts`, so any link already shared keeps working), and the static file is deleted.
- The footer and the FAQ link to it.

**Checks** (production build, `redesign/after/round4/checks*.json`):

- the switcher, by mouse, keyboard and with storage blocked
- the remembered style, header and footer links, and the redirect with its hash
- FAQ keyboard open and close
- canonicals and the sitemap
- the `.html` redirect
- the toggle on blog, post, legal, Website Care, overview and 404
- no page errors and no sideways scroll on any page at 1920×957 or 390×844

Screenshots are in `redesign/after/round4/` (§8 lists what to look at).

**Analytics during tests:** the site's Google Tag Manager also runs on localhost. Earlier rounds' test visits therefore reached Clarity, Google Analytics and the Google Ads tag, which fires a request with `en=conversion` on page load. From round 4 on, the test scripts block those hosts. See §8 #18.

## 0a. Round 3 (2026-12-01): no kanji; the particles form the work itself

**Why.** The owner asked to drop the kanji. They did not show what Nipporia builds, 網・掌・動 were unclear, English and Arabic visitors could not read them, and in calm mode the page read as "a kanji site". The particle motion was the part worth keeping.

**What changed:**

- **A has no kanji step any more.** On load, the wordmark's two yellow i-dots burst into particles that form the first field's shape (the hopping pixel character) beside the headline. Scrolling rebuilds the same particles into each field's shape in turn. Calm mode shows the same shapes, fading in and morphing in place.
- **One silhouette per field**, each with a small idle motion in full mode (held still in calm mode), and every one still reacts to the pointer:

  | Field | Shape | Idle motion (full mode only) |
  |---|---|---|
  | Game | a pixel game character | hops |
  | AI | a network of connected nodes | a pulse travels along the links |
  | Web | a browser window (tab bar, three dots, address bar) with a small globe inside | the globe turns in 3D |
  | Mobile | a phone with UI cards | floats |
  | Marketing | a rising bar chart with a yellow trend arrow (chosen over a megaphone: it reads at a glance and says "results grow") | the bars breathe up from the baseline |
  | Drone | a quadcopter seen from the front at three-quarters, with a yellow camera | hovers; the four two-bladed props spin |
  | Robotics | an industrial robot arm holding a yellow block | shoulder and elbow turn |

- **No kanji anywhere in A, B or C:**
  - A: the hero, the stage, the panels and the still version.
  - B: the district sticker now shows the district name only.
  - C: the hero caption and the phone strip show the field name.
  - Shared parts: the field tabs show a small icon of the same shape, with the name at wide sizes and in the accessible label. The still grid shows only the field's picture.
  - Service pages: the big kanji and readings are gone, and links to other fields carry the icon.
  - The `kanji` and `reading` fields were removed from the copy data and its type, so they can't creep back in.
  - Concept A is renamed 「粒のかたち」 / "Living Particles" / «جزيئات حيّة». Its intro line is now 「スクロールすると、粒が7つの仕事の形に次々と組み変わります。」.
  - No meta title or OG text contained a kanji, so none changed.
- **Matching icons.** The still icons (`FieldGlyph`) for web, marketing and drone were redrawn to match the new particle shapes (browser + globe, bar chart + arrow, front-view quadcopter), so the still, calm and full versions show the same thing.
- **Text swap without overlap.** Field panels in A and B now share one grid cell. The old text fades out (0.18 s) before the new text fades in (after 0.2 s), and the hero headline hands over the same way. A Playwright check counted the text blocks visible every 60 ms while scrolling across field boundaries. In A, in both full and calm mode, and in B, at most one was visible at a time.
- **The game character is denser.** Its pixels are now filled solid instead of snapped to a 3×3 dot grid, which looked faint at rest.

**Screenshots and strips for round 3** are in `redesign/after/round3/`, with the same layout and file names as round 2 (described below): hero and fields strips for full and calm mode, at 1920×957 and 390×844, plus stills, toggle results and service pages. `checks.json` shows no horizontal scroll, no page errors, all pages 200, and the toggle still stops, remembers and resumes in all three concepts.

## 0. Round 2 (2026-12-01): motion on the first screen, a calm mode, seven fields

*Round 3 (above) replaced the kanji. Where this section mentions kanji (遊, 飛, 動), they are no longer on the site.*

**Why.** The owner saw no animation at all. Their Windows has "Animation effects" turned off, so Chrome reports `prefers-reduced-motion: reduce`, and round 1 swapped every stage for a still grid. The motion also only started after scrolling past the hero. Round 2 fixes both.

**Three motion modes.** The mode is stored on `<html data-motion>` and set by a tiny inline script in `<head>` before first paint (`src/lib/motion/motionMode.ts`):

| Mode | When | What moves |
|---|---|---|
| `full` | the default, or the visitor pressed 「動かす」 | everything |
| `calm` | the OS asks for reduced motion and the visitor has not chosen | the same idea, toned down: particles and shapes fade and morph in place; no big camera moves, no parallax, no flashing, no bursts, no springy overshoot; nothing auto-repeats for longer than about 5 s |
| `still` | the visitor pressed 「動きを止める」 | nothing; each stage shows a designed still version |

**The toggle.** A button in the header (and in the phone header) reads 「動きを止める」 while things move and 「動かす」 while they are still. "Stop motion / Play motion" in en, and «إيقاف الحركة / تشغيل الحركة» in ar. It has `aria-pressed`. The choice is saved in `localStorage` (`np-motion`), inside try/catch, so it survives reloads and still works where storage is blocked. 「動かす」 always means full motion, even when the OS asks for less: the visitor's explicit choice wins.

**The first screen is now the signature.** Each concept's hero comes alive on load, without scrolling:

- **A.** The wordmark sits in the hero. About 1 s after load its two yellow i-dots burst into particles, which gather into 遊 beside the headline. Scrolling then carries the same particles through the seven fields. Calm mode: the particles fade in where the kanji is and settle without the burst or the curl; they do not react to taps.
- **B.** The whole town is the hero. Districts pop in one after another, the roads draw themselves, and a yellow pixel walks the route once (only while the page is at the top). Scrolling flies the camera district to district. Calm mode: districts and roads fade in; between districts the camera cuts with a cross-fade instead of flying.
- **C.** The seal plays through all seven field shapes once (about 4.7 s) and comes back to the seal. Pressing it plays the tour again. Calm mode: the same tour with a soft ease (about 5 s), no bounce, no blinking, no stamp squash.

**Two new fields: drone and robotics.**

| Field | Kanji | Why this kanji | Particle shape (A) | District (B) | Seal shape (C) |
|---|---|---|---|---|---|
| ドローンソフトウェア開発 | 飛 (とぶ, to fly) | The plainest everyday word for what a drone does. The kanji itself looks like wings, so it reads well as a big glyph. | a quadcopter: a body and four rotors whose blade particles spin around each rotor centre while the whole craft hovers | 発着場 / The Launch Pad / منصة الإقلاع: a landing pad, a hovering drone, a control booth showing a route, a windsock | a "+"-shaped quadcopter that hovers |
| ロボットソフトウェア開発 | 動 (うごく, to move) | Robot software is about making machines move safely. 機 (machine) was considered, but it has no natural standalone reading and reads as "equipment" rather than what we do. | a robot arm: base, two segments that bend at shoulder and elbow, and a gripper that lifts a yellow block | 工房 / The Workshop / الورشة: an open workshop with a robot arm lifting a yellow block, a camera, a conveyor | an arm holding a yellow block that tilts as it works |

**Scope on the site** (ja, en and ar; `/[lang]/services/drone` and `/[lang]/services/robotics`):

- **Drone:** flight control and mission apps, ground-control dashboards, autonomous waypoint missions, aerial data processing (photos and video into maps, 3D models and inspection material), and simulation. The page says flying is governed by rules such as 航空法, and that operating conditions are confirmed together first.
- **Robotics:** ROS 2 software, robot control and monitoring apps, computer vision, simulation, and AI integration. The page says safety procedures are decided before anything runs on real hardware.
- No clients, results or certifications are claimed for either field. Neither page has related works, because none of the three Works projects is in these fields.

**Service pages.** All seven fields now have their own page at `/[lang]/services/{game,ai,web,mobile,marketing,drone,robotics}` (21 pages, statically generated, in the sitemap). Each has the field's kanji and title, a lead, 4–5 things we build, the sourced figure for that field, related Works where there are any, the process, links to the other fields, and the contact form. Every field on the home page links to its page, and the footer lists all seven.

**Screenshots and strips for round 2** are in `redesign/after/round2/` (production build, 2026-12-01, Chrome via Playwright):

- `motion/{concept}_{full|calm}_{desktop|phone}_hero_strip.jpg`: the first screen at about 0.4, 1.0, 1.7, 2.6, 3.8 and 5.6 s after load, without scrolling. `full` = `reducedMotion: 'no-preference'`; `calm` = `reducedMotion: 'reduce'`. Desktop is 1920×957 (the owner's viewport) and phone is 390×844.
- `motion/{concept}_{full|calm}_{desktop|phone}_fields_strip.jpg`: one frame per field (7) while scrolling through the stage.
- `motion/*.webm`: the recordings behind the strips (git-ignored, in this worktree only).
- `{concept}_ja_{desktop|phone}_still.jpg`: the page after pressing 「動きを止める」 and reloading.
- `{concept}_{ja|en|ar}_{desktop|phone}.jpg`: the first screen 3 s after load in each language.
- `svc-*`: service pages (full-page shots for `svc-drone_ja` and `svc-robotics_ar`).
- `checks-*.json`: the toggle results, the `data-motion` mode seen in each run, the horizontal-scroll check and page errors.

**New sources** (read by a research subagent on 2026-12-01, and shown on the site with their dates):

| On the site | Source | Date |
|---|---|---|
| Japan's drone business market is estimated at ¥4,973億 in FY2025, up 13.8%. | インプレス総合研究所『ドローンビジネス調査報告書2026』 https://research.impress.co.jp/topics/list/drone/728 | 2026-03-24 |
| Robot orders in 2025 were ¥9,258億 (Japan Robot Association member basis), up 27.8%. | 日本ロボット工業会「2025年度 事業報告書」 https://jara.jp/about/img/release/jigyo_hokoku/jara_jigyo_hokoku_2025.pdf | 2026-05-29 |

All new and changed Japanese went through /humanizer-ja. For example, the vague 「法令のルール」 became 「航空法などの決まり」, and the stock phrase 「数字の見える化」 became 「毎月のふり返り」. Japanese text now breaks between phrases (`word-break: auto-phrase`), so words such as ドローン are no longer split across lines in Chrome and Edge.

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

All three use **native scroll** (a tall section with a sticky viewport; nothing is prevented) and keep every word in the DOM. Since round 2 they play a calm version under `prefers-reduced-motion` and switch to a designed still version only when the visitor presses 「動きを止める」 (see §0). The still version is a card grid with each field's picture, and its intro text says the fields are shown still instead of asking the visitor to scroll or touch. The round-1 notes below describe five fields; there are now seven (§0).

### A · 粒のかたち / Living Particles (recommended; was 粒の漢字 / Living Kanji, see §0a)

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

- One original illustrated town on a 3300×1700 world with seven districts: Arcade Street (game), Lab Hill (AI), Signal Tower (web), The Pier (mobile), The Square (marketing), The Launch Pad (drone) and The Workshop (robotics).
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
- `prefers-reduced-motion` gives the calm version; 「動きを止める」 gives a designed still (§0)
- no scroll hijacking anywhere

## 4. Content and sources

Copy is in `src/i18n/motion/{ja,en,ar}.ts`. The Japanese was reviewed with /humanizer-ja: I removed 「一方で」 and a decorative tag line after a statistic, and stopped every list being exactly three items.

**Works** shows only these three projects, described from what each public page shows (visited as a visitor on 2026-12-01, with no sign-in and no analytics or ads accounts):

- **Kanji Dash** (https://kanji.nipporia.com). The site calls itself "Kanji Dash". It has a five-highways journey map from JLPT N5 to N2, forest-run stages, falling-word puzzles and writing practice.
- **Nipporia AI Academy** (https://academy.nipporia.com/claude-code). It has 4 courses with 56 lessons, about 30% of each course free without sign-up, subtitles on every lesson, a community, and a ¥4,980/month membership (the price is not quoted on our site). The LMS internals were not viewed.
- **Hadis** (https://mac-hadis.com). A buyback site for used machinery and power tools: an item list, the buyback steps, and quotes by phone, email or LINE.

**Trend figures (removed in round 5, kept here for the record):** each one was opened and checked on its source page on 2026-12-01. None of them is on the site any more.

| On the site | Source | Date |
|---|---|---|
| 86.4% of Japanese companies use generative AI in some work. The base excludes 「わからない」, and the site says so. | 総務省『令和8年版 情報通信白書』 https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/html/nd121130.html | 2026 |
| 3.9% list 「売上や利益が向上した」 among the effects of AI adoption (91.6% list efficiency). The figures are about AI adoption in general, so the copy says "AI". | IPA「DX動向2026」 press release PDF https://www.ipa.go.jp/pressrelease/2026/rcu1hd0000016yh4-att/press20260716.pdf (図表7) | 2026-07-16 |
| WebGPU is supported in Chrome, Edge, Firefox and Safari. Support varies by OS and version, and the copy says so. | web.dev https://web.dev/blog/webgpu-supported-major-browsers | 2025-11-25 |
| Japan's 2025 game content market was ¥2兆5885億, up 8.0%. | ファミ通ゲーム白書2026 https://www.famitsu.com/article/202608/83758 | 2026-08-06 |
| 91.8% of households own a smartphone, and TV ownership is now below it. | 総務省「令和7年 通信利用動向調査」 https://www.soumu.go.jp/menu_news/s-news/01tsushin02_02000183.html (PDF 001074767) | 2026-05-29 |
| Internet ads were 50.2% of Japan's total ad spend in 2025, the first time over half. | 電通「2025年 日本の広告費」 https://www.dentsu.co.jp/news/release/2026/0305-011003.html | 2026-03-05 |

Round 4 removed the home page's "Now" section and round 5 removed the figure from each service page, so the site shows no market figures. There are no guarantees, no "No.1" claims and no invented numbers. 「相談は無料」 matches the free consultation already offered on the live site.

## 5. Images: source and licence

| File | Source | Licence / rights |
|---|---|---|
| `public/images/motion/district-*.webp` (7: five from round 1, plus `district-drone` and `district-robotics` from round 2 in the same chat and style) | Generated with ChatGPT on the owner's account, in a new chat ("Write District Illustrations") in a new tab I opened and closed. The prompts asked for an original isometric flat-vector style: ink outlines, paper ground, one yellow accent, no text, no people, not based on any existing game, brand or artist. | AI output belongs to the account holder under OpenAI's terms. The 1254 px PNGs were saved from the chat, the flat beige background was removed (flood fill from the edges) so each district sits on the map grid, and they were downscaled to 900 px WebP (about 90 KB each). A sixth image, a first style test (a plaza with a fountain), was not used. |
| `public/images/motion/studio.webp` (round 4, the 「Nipporiaについて」 picture) | Generated with ChatGPT on the owner's account on 2026-12-01, in a new chat ("Create Isometric Studio Illustration") in a new tab I opened and closed. The prompt asked for an original isometric cut-away of a small studio room in the same ink/paper/one-yellow style: desks, monitors, a laptop, a phone, a drone on a shelf, a robot arm on a workbench; **no people**, no text, no logos. | AI output belongs to the account holder under OpenAI's terms. The 1536×1024 PNG was downscaled to 1400×933 WebP (145 KB). It is captioned on the site as an illustration, not the real office. |
| `public/images/blogs/development-inquiry-estimate-checklist-cover.jpg` (round 5, the blog cover, hero and OG image) | Generated with ChatGPT on the owner's account on 2026-12-01, in a new chat ("Generate Blog Illustration") in a new tab I opened and closed. The prompt asked for an original isometric flat-vector desk scene in the same ink/paper/one-yellow style: a clipboard checklist with yellow ticks, a laptop and a phone showing wireframe blocks, sticky notes, a pencil, a ruler and a calculator; **no text, letters or numbers**, no people, no logos. | AI output belongs to the account holder under OpenAI's terms. The 1536×1024 PNG was widened with its own paper colour (not cropped) to 1200×630 and saved as an 88 KB JPG. It replaces the old cyan/navy cover, which is deleted. |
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
  - `public/images/motion/` (the 7 district illustrations and the 3 Works screenshots)
  - round 2: `src/lib/motion/motionMode.ts`, `src/components/motion/MotionToggle.tsx`, `src/components/motion/ServicePage.tsx`, `src/app/[lang]/services/[field]/page.tsx`
  - round 4:
    - `src/components/motion/sections/AboutFaq.tsx`, `src/components/motion/StyleSwitcher.tsx` and `src/lib/motion/stylePref.ts`
    - `src/components/motion/WebsiteCarePage.tsx` and `src/app/[lang]/website-care/page.tsx`
    - `src/lib/metadata/pageAlternates.ts`
    - `public/images/motion/studio.webp`
  - round 4 restyles: blog index and post (`src/components/pages/blog*`, `src/styles/blog.css`), business overview, the legal layout and commerce table, templates, both 404s, loading, and `ContactFormFields` (classes only)
  - round 4 removals: `public/website-care.html` (now a redirect) and the home `Now` component
- **Checks:** `npm run build` and `tsc --noEmit` pass. The production preview runs with `npx next start -p 3104`.
- **Routes:** `/[lang]` renders style A. `/[lang]/concept/map` and `/[lang]/concept/seal` render B and C. Since round 4 they are indexable, with the canonical pointing at `/[lang]` (§0b).
- **Layout:**
  - The new header and footer replace the old ones on every page.
  - FloatingSocial and StickyCTA are removed from the layout; the social links are in the footer.
  - GTM is unchanged.
- **Theme:** new Tailwind tokens were added; old tokens are kept, so blog, legal and business-overview still render. The body background is now paper instead of the lavender gradient.
- **Contact:** the form reuses `useFormHandler` with the existing `/api/send-email` handler. **It was never submitted while testing.**
- **Fonts:** Zen Kaku Gothic New and Unbounded were added.
- **Unchanged:** the old home components remain in the repo but are unused.

## 8. Owner checks

1. **Display styles A, B and C stay as a visitor feature** (round 4).
   - **Which style is the default?** It is A 粒 today. To make B or C the default, render it in `src/app/[lang]/page.tsx` and swap it with A's route.
   - **The switcher:** try 「表示スタイル」 on your phone and PC. It sits at the bottom of the home pages and in every footer, and your choice is remembered in this browser.
   - **Search engines:** they index only the home URL; B and C point their canonical at it (§0b).
2. **FAQ wording.** All six answers come from text already on the site (§0b table), but please read them as promises.
   - **NDA:** 「はい。コードやデータをお預かりする前に、秘密保持の取り決めを交わします。」 generalises what the Website Care page says to all work. Please confirm you sign NDAs for normal projects, or soften it.
   - **Prices:** the 特定商取引法 page is the only place prices appear. The FAQ points there and quotes only the 50% / 50% split and 1〜3ヶ月.
3. **「Nipporiaについて」.** Check the four facts (2024年4月設立, 埼玉県久喜市, 日本語・英語, 企画・設計・開発・公開後の改善) and the line 「少人数なので、話の行き違いが起きにくいと思っています。」, which is an opinion, not a promise. Please also look at the studio illustration (§5): it shows no people and is captioned as an illustration.
4. **Website Care moved** from `/website-care.html` to `/en/website-care` (also `/ja/…` and `/ar/…`, same English page).
   - The old URL redirects (307), so emails and ads already sent keep working.
   - Once you are happy, the redirect can be made permanent (308) in `next.config.ts`.
   - The page's wording is unchanged, including the "prepared September 30, 2026" line.
5. **Drone and robotics: can we really do this?** The site now offers drone software (flight control and mission apps, ground-control dashboards, autonomous waypoint missions, aerial data processing, simulation) and robotics software (ROS 2, control and monitoring apps, computer vision, simulation, AI integration). Please confirm the team can deliver each item. Remove any you would not take on today; the lists are in `src/i18n/motion/*.ts` under `services.pages.drone` / `.robotics` and `stage.stations`.
6. **Drone and robotics: legal and safety wording.** The drone page says flying is governed by rules such as 航空法 and that operating conditions are confirmed together first. The robotics page says safety procedures are decided before anything runs on real hardware. Please check this is how you want to work, and whether you need to mention who holds flight permits or does on-site work (we do not claim to fly drones or install robots ourselves).
7. **The seven particle shapes** (§0a): please check each one reads as its field at a glance on your own screen, especially the bar chart for marketing (a megaphone was the alternative) and the front-view drone. Try it in calm mode too (Windows "Animation effects" off).
8. **Market figures are gone** (round 5). If you want any back on a service page, the sources are kept in §4.
9. **Service pages:** 21 new pages (`/[lang]/services/*`) go into the sitemap. Please read at least the ja pages for drone and robotics.
10. **The motion toggle and calm mode:** please try `/ja` on your own PC (with Windows "Animation effects" off). The hero should now move gently; 「動かす」 switches to full motion and 「動きを止める」 stops everything. Your choice is remembered in this browser.
11. **New district images** (The Launch Pad, The Workshop) came from the same ChatGPT chat and style. Please look at them before publishing.
12. **Arabic copy**, including all the new drone, robotics and service-page text and the round-4 About, FAQ and switcher text, was written for this branch; please have a native reader check it.
13. **Hadis:** please confirm the client is happy to have a screenshot shown, and that "website" is the right description of Nipporia's role.
14. **Kanji Dash naming:** the live site says "Kanji Dash", and so does our copy.
15. **"相談は無料":** kept from the live site. Remove it if it no longer applies.
16. **Legal pages.** The privacy policy was restyled only. The 特定商取引法 page and the terms of service got the owner-approved wording in round 5 (§0c): the Website Care and software-development price blocks, one line under 動作環境, and the new 第2条 list. Payment timing, refunds and cancellation, prohibited acts, IP, jurisdiction and 制定日 are unchanged.
    - **最終更新日 is set to 2026年12月1日** on both pages (ja/en/ar). If the site launches later, change it to the actual launch date: `updatedDate` under `termsOfService` and `commerceDisclosure` in `src/i18n/translations/{ja,en,ar}.ts`.
17. **ChatGPT district images (round 1):** check they are acceptable to publish. The arcade's pixel creature is an original prompt, but please look at it yourself.
18. **Analytics from test visits.** The site's Google Tag Manager runs on every page, including localhost, so the test browsers in rounds 1 to 3 sent page views to Clarity, Google Analytics and the Google Ads tag (which sends a request marked `en=conversion` on page load). From round 4 on, the test scripts block those hosts. You may want to filter localhost traffic in those tools, and check whether that Ads conversion should really fire on every page view.
19. **Old home components** (`src/components/pages/home/**`, `common/sections/Header|Footer`, FloatingSocial, StickyCTA) are no longer imported by any page and still carry the old purple in their own class names and SVG icons; nothing on screen uses them (round 5 scan). They can be deleted in a clean-up.
20. **Screenshots to look at:** round 5 adds `redesign/after/round5/` (service offer grids, blog post and list, business overview). `redesign/after/round4/home-{A,B,C}_{ja,ar}_{desktop,phone}_{top,about,faq}.jpg` and one full-page shot per page type (`blogs`, `blog-post`, `service-web`, `business-overview`, `website-care`, `privacy`, `terms`, `commerce`, `templates`, `404`) at desktop and phone.
21. **The new blog cover** (§5): please look at it before publishing; it shows no text.
22. **Unknown URLs return status 200.** Any path that does not exist (for example `/ja/nope` or a deleted image such as the old blog cover) gets the 404 page with HTTP status 200, a "soft 404". This comes from the existing `[...catchAll]` route and was not changed on this branch; search engines may index such URLs. Worth fixing in its own change.
