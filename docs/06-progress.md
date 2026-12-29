# 06 — Progress (live tracker)

**Last updated:** 2026-09-22 · **Current phase:** 3, live on the hosted.app URL; next: domain, rules deploy, enquiry notifications. Built from (both designs locked: landing v0.2 at `/`, portfolio v0.5 at `/portfolio`)
Legend: `[ ]` not started · `[~]` in progress · `[x]` done · `[-]` dropped

## Phase 0: Workspace ✅
- [x] Folder `D:\dev_abishek\resume-its`, git repo, `main` + `dev` branches
- [x] README, CLAUDE.md, AGENTS.md, .gitignore, .gitattributes, .editorconfig
- [x] Docs skeleton 00–09 with first drafts
- [x] Draft design tokens (`design/tokens.json`), contrast computed for both themes
- [x] Content inventory seeded from Massclick repos, VPS docs and memory

## Phase 1: Content & concept sign-off
- [ ] Abishek answers `08-open-questions.md` (at least the 🔴 ones)
- [ ] Pick the one-liner
- [x] Approve concept: "Search my work" + kolam grid (D-001)
- [x] Approve stack & Firebase setup (D-002, D-007: personal Firebase account)
- [ ] Connect GitHub (Its-Abishek-01) → review other projects → update inventory
- [ ] Confirm the case-study list + order

## Phase 2: Design prototype (static HTML, no build)
- [x] Hero + search interaction prototype (v0.1)
- [x] Kolam grid: idle field + line-draw demo + scroll spine (v0.1)
- [x] Type & color specimen (both themes, width slider, spring demo) (v0.1)
- [x] Six case-study cards + proof strip + pinned system-map story + journey (v0.1)
- [x] v0.1 (kolam) reviewed. Execution liked, idea rejected (D-010)
- [x] Concept round reviewed (D-011)
- [x] v0.2 combined prototype · https://claude.ai/artifact/RgafAPhexXDiuHBdwnPQXn (git tag v0.2-prototype)
- [x] v0.3 developer edition · https://claude.ai/artifact/CyqsnZmoNFDeY2vdJWMzKN (look liked; structure too busy)
- [x] v0.4 clean redesign · https://claude.ai/artifact/SJ1TzEEhUKgxoQvhN4ov21 (too close to Kamal's flow)
- [x] **v0.5 repo + hot reload: LOCKED as the portfolio** · https://claude.ai/artifact/HMPJkuYxGdeJu3R7C16TCb (tag v0.5-portfolio-locked)

## Phase 2b: Freelance landing page (D-016)
- [x] Answer landing questions (D-017)
- [x] Landing v0.1 · https://claude.ai/artifact/6QzRnhdinBUJFbpef5ZF2X (reviewed: wanted more space + Apple-like)
- [x] **Landing v0.2 LOCKED** · https://claude.ai/artifact/Kidn8byNzUV6bgom8eiPR9 (tag v0.2-landing-locked)
- [ ] SEO plan: keywords, metadata, JSON-LD, sitemap, Google Business Profile
  - 01 Teardown · https://claude.ai/artifact/2dVCMpLHm3qcTkCLs6By8G
  - 02 Powers of Ten · https://claude.ai/artifact/ALUb5gs3rJyNAUZ7F6h3Rf
  - 03 Cinematic chapters · https://claude.ai/artifact/NPHxd4yztNzmE2gbrSBzav
  - 04 Departure board · https://claude.ai/artifact/MuFXNjCB2Aess78jyehMVa

## Phase 3: App scaffold & Firebase
- [x] Next.js 16 + TypeScript app (`app/`), deps installed (next, react 19, gsap, lenis, zod, firebase-admin)
- [x] Locked designs ported with zero drift: `/` = landing v0.2, `/portfolio` = portfolio v0.5 (D-022)
- [x] SEO basics: metadata, canonical, JSON-LD (ProfessionalService + FAQPage, Person), sitemap.xml, robots.txt
- [x] `/api/enquiry` → Firestore (zod validation, per-IP rate limit)
- [x] Typecheck passes (`npm run typecheck`)
- [x] First production build passes (`npm run build`): `/`, `/portfolio`, sitemap, robots all static; `/api/enquiry` dynamic
- [x] Abishek signed in: gh as Its-Abishek-01 (in his own Command Prompt), `firebase login:add` abishek.mk.01@gmail.com
- [x] GitHub repo created (private): https://github.com/Its-Abishek-01/abishekmk.dev, `dev` + `main` pushed
- [x] Firebase project created: `abishekmk-dev` (owner abishek.mk.01@gmail.com)
- [x] Firebase config in repo: `.firebaserc`, `firebase.json`, `firestore.rules` (deny all client access), indexes
- [x] Blaze billing enabled (Abishek)
- [x] Firestore (default) created, production mode (Abishek)
- [x] App Hosting backend `abishekmk` (asia-southeast1), auto-rollout from `main`: **LIVE** https://abishekmk--abishekmk-dev.asia-southeast1.hosted.app
- [x] Live checks 2026-09-22: `/`, `/portfolio`, sitemap, robots = 200; `/api/enquiry` saves to Firestore (one labelled TEST doc, safe to delete)
- [x] Firestore rules deployed 2026-09-22 (deny all client access); public REST read of `enquiries` returns 403
- [x] Interim domain `abishek.wiozen.in` wired into code (D-026); Google Search Console verification meta tag added
- [x] Search Console property verified, sitemap submitted; URL Inspection "Test Live URL" on `/sitemap.xml` confirms "URL is available to Google" (2026-09-22, 10:45 PM). Sitemaps-tab still showed stale "Couldn't fetch" right after — that tab lags behind the real crawl; parked, not a real issue
- [ ] Buy a real domain (RDAP 404 on 2026-09-22 = looked unregistered for shortlist) → add custom domain in App Hosting → DNS records → HTTPS → swap domain refs back off `abishek.wiozen.in`
- [x] Enquiry alerts to Abishek's phone via Telegram bot (`lib/server/telegram.ts`, secrets `telegram-bot-token` / `telegram-chat-id` in apphosting.yaml)
- [x] Bot created, secrets set + access granted, `15486a1` live
- [x] Live test 2026-09-22: `{"ok":true,"saved":true,"alerted":true}`: saved to Firestore and sent to Telegram

## Phase 3b: Live visits + chat (D-025)
- [x] Code: `lib/server/{db,tg,rate,live}.ts`, `/api/live/{start,event,poll,say}`, `/api/telegram/{webhook,setup}`, `components/live/LiveWidget.tsx`, `app/live.css`; events wired in both pages
- [x] Typecheck + production build pass
- [x] Abishek: set secret `telegram-webhook-secret` (value given in chat), THEN push dev + main
- [x] Abishek: open `/api/telegram/setup?key=<secret>` once after deploy (registers the webhook). Done 2026-09-22: `{"ok":true}`, webhook = `https://abishekmk--abishekmk-dev.asia-southeast1.hosted.app/api/telegram/webhook`
- [ ] Abishek: open the site once with `?me=1` on his own phone/PC so his visits are ignored
- [x] Test: visit from another phone → Telegram buzz → reply → card appears → chat (Abishek confirmed working 2026-09-22)

## Phase 4: Home page
- [ ] Hero + search (index builder + scorer + combobox a11y)
- [ ] Proof strip
- [ ] Selected work cards
- [ ] System map (signature)
- [ ] Stack, timeline, lab teaser, contact (Firestore + App Check)

## Phase 5: Case studies
- [ ] MDX pipeline + zod frontmatter
- [ ] Write 5–6 case studies (draft → Abishek fact-check → publish)
- [ ] Kolam diagram component for architecture sections

## Phase 6: Polish
- [ ] Motion pass (springs, reduced motion)
- [ ] Accessibility audit (keyboard, screen reader, contrast)
- [ ] Performance budget met (Lighthouse CI)
- [x] Résumé PDF v1 (D-028): `resume/abishek-mk-resume.html` → `resume/Abishek-MK-Resume.pdf`, one A4 page
- [x] Résumé themed edition, deep navy two-column (D-030, replaced the colourful D-029): `resume/abishek-mk-resume-color.html` → `resume/Abishek-MK-Resume-Color.pdf`, one A4 page
- [x] Full-length CV, both editions (D-032): `resume/abishek-mk-cv.html` → `resume/Abishek-MK-CV.pdf` and `resume/abishek-mk-cv-color.html` → `resume/Abishek-MK-CV-Color.pdf`, 3 A4 pages each, verified
- [x] Cover letter template, both editions (D-033): `resume/abishek-mk-cover-letter.html` and `-color.html` → the two Cover-Letter PDFs, 1 A4 page each, 6 mm spare
- [x] Application 1 — **GOAT Robotics** (D-034): `resume/abishek-mk-cover-letter-goat-robotics.html` (+ `-color`) → `resume/Abishek-MK-Cover-Letter-GOAT-Robotics.pdf` (+ `-Color`), 1 A4 page each, 11–12 mm spare, no slots left. **Not sent** — Abishek emails it to hr@goat-robotics.com with the résumé and CV attached. Subject, body and the attachment list are written out in `resume/email-goat-robotics.md` (email only: their /careers form takes a single file)
- [x] Skills update 2026-12-29: OAuth 2.0, JWT, rate limiting (résumés + CV) and TypeScript (résumés); sources in `02-content-inventory.md`; four PDFs re-rendered (résumés 1 page, CVs 3). CV only: web, server, AI/ML, testing and SMS skills added. Portfolio `stack.json` (content.ts + prototype v05) carries the same skills.
- [x] OG images and favicon (2026-12-29): Slash A logo (`design/logo/`) in `app/favicon.ico`, `icon.png`, `apple-icon.png`; `opengraph-image.png` for `/` and `/portfolio`, colours from `design/tokens.json`. Live 2026-12-29

## Phase 7: Launch
- [ ] Custom domain + SSL on App Hosting
- [x] SEO: metadata, sitemap, JSON-LD `Person` (live)
- [x] Google Search Console: sitemap + indexing requested (Abishek, 2026-12-29); indexing not yet confirmed
- [x] Update LinkedIn / GitHub profile links (Abishek, 2026-12-29)

## Session log
| Date | What happened |
|---|---|
| 2026-12-29 | Skills refreshed on résumés, CV and portfolio (D-037); Slash A logo, link previews and `/contact.sh` redirect (D-038). Deployed and checked live. The site's packages are still not installed locally, so no local typecheck or build |
| 2026-12-01 | Local `dev` brought up to `origin/dev` (was 12 commits behind, incl. the GOAT Robotics letter). Massclick removed from the landing page (D-035): card, statement clause, highlight key, card animations; `port_prototypes.py` re-run, only `lib/landing/markup.ts` changed. Typecheck not run (`node_modules` not installed). Same day: VandiZone card retold as the marketplace (D-036). Needs Abishek's push to go live. |
| 2026-09-22 | Interim domain `abishek.wiozen.in` swapped in everywhere `abishekmk.dev` was hardcoded (D-026); Google Search Console verification meta tag added to `app/layout.tsx`. Couldn't run typecheck (`node_modules` not installed locally) — changes are simple string literals, low risk. |
| 2026-11-26 | Cover letter filled in for **GOAT Robotics** (D-034), the first application off the template: an AMR manufacturer in Neelambur, Coimbatore, whose careers page hires software engineers year-round and asks applicants to "tell us what you want to build". Both editions rendered and verified at 1 page (11 mm spare plain, 12 mm navy), no slot tint left. The “why them” paragraph points VandiZone’s dispatch, console and proof-of-work at their GT Studio and Orchestrix software; company facts read off goat-robotics.com the same day. The template itself was not touched. **Nothing sent** — sending is Abishek’s to do. He confirmed the framing the same day: Software Engineer, on site in Coimbatore `[confirmed]`. He sends the **plain** edition `[confirmed]`: `Abishek-MK-Cover-Letter-GOAT-Robotics.pdf` + `Abishek-MK-Resume.pdf` + `Abishek-MK-CV.pdf`. |
| 2026-10-27 | Cover letter added as a reusable template in both editions (D-033), 1 page each, verified. VandiZone-led opening; three per-application slots (company, role, “why them” paragraph) highlighted so they print. The hiring pack is now résumé + CV + cover letter, each in plain and navy. Committed on `dev`. |
| 2026-10-27 | Full-length CV added in both editions (D-032), 3 A4 pages each, PDFs verified (links and every project present). Holds what the one-pagers cut: Massclick at 12 bullets, VandiZone at 11, plus Selected projects, HSC/SSLC and Recognition. Still `[ask]` inside it: Daybook's publish level, whether Sound Detective is published, and how much of the production incident to tell — the CV uses the conservative version (no provider, no IPs). Committed on `dev`. |
| 2026-10-27 | VandiZone rewritten everywhere from the Caller Handbook (D-031): confirmed as his own solo build across all four surfaces (two Flutter apps, ~20-module office console, public website) on Firebase Cloud Functions. Both résumés re-rendered and verified at 1 page (plain 3 mm spare; navy 5 mm spare, columns level at 292/292); Massclick trimmed 7 → 5 bullets to make room. Portfolio `work/vandizone.dart` expanded to a 5-point case study. **`npm run typecheck` could not run — `node_modules` is not installed locally**, so the content.ts edit is unverified by the compiler. Nothing pushed. |
| 2026-10-27 | Abishek sent the VandiZone Caller Handbook v1.0 (26 Oct 2026, 51 pp). It documents a four-surface platform (customer app 2.0.14, VZ Captain 2.1.20, ~20-module office console, public website with a load board) against a résumé line that claims only "two Flutter apps with maps and FCM". Full feature set recorded in `02-content-inventory.md` as a new section; build scope asked as Q21 in `08-open-questions.md`. Nothing published yet — waiting on which surfaces are his. |
| 2026-09-23 | Colourful edition looked like a webpage → replaced by a deep-navy two-column themed edition (D-030); `color.print` reduced to navy/tint/rule. |
| 2026-09-23 | Résumé colour edition built (D-029), `color.print` tokens added. Note: `dev` is pushed but `main` is still at bb9018f, so the portfolio years-only fix is not live yet. |
| 2026-09-23 | Résumé v1 built (D-028): one-page A4, ATS-safe, PDF verified with headless Edge. Degrees = Computer Science (confirmed); job dates years-only because months are unconfirmed ; the portfolio's `experience.log` (content.ts + locked prototype v05) switched to years only too. |
| 2026-09-23 | Massclick OTP/SMS-pumping defence added to the portfolio as `work/otp-abuse.js` (D-027); inventory row added; typecheck green. Not pushed. |
| 2026-09-22 | Live visits + chat deployed; Telegram webhook registered (`{"ok":true}`). Next: `?me=1` on own devices, then end-to-end chat test. |
| 2026-09-22 | Built live visits + Telegram chat (D-025); build green; waiting on the webhook secret + push. |
| 2026-09-22 | Domain search: Abishek wants a catchy new brand name (~₹200). Shortlist in docs/10-handoff.md §7. Added docs/10-handoff.md so any agent can continue without local memory. |
| 2026-09-22 | Telegram enquiry alerts live and verified (saved + alerted). Two TEST enquiries in Firestore are safe to delete. |
| 2026-09-22 | SITE LIVE on App Hosting (asia-southeast1). Enquiry → Firestore verified. Domain not bought yet. |
| 2026-09-22 | Firebase project abishekmk-dev created; Firestore creation waits on the API being enabled in the console. Config files committed. |
| 2026-09-22 | Repo Its-Abishek-01/abishekmk.dev created (private), dev + main pushed. Repo-local git credential helper = `gh auth git-credential`. |
| 2026-09-22 | Phase 3 started: Next.js app scaffolded, both locked designs ported, SEO + enquiry API added, typecheck green (D-021, D-022). |
| 2026-09-22 | Landing v0.2 LOCKED, WhatsApp number confirmed (D-020). Starting Phase 3. |
| 2026-09-22 | Landing v0.2: Apple-like product page, VandiZone + Massclick as past projects (D-019). |
| 2026-09-22 | Landing v0.1 built and published (D-017, D-018). |
| 2026-09-22 | Portfolio LOCKED at v0.5 (D-015). Next: freelance landing page with SEO (D-016). |
| 2026-09-22 | v0.5: new developer-native flow, portfolio as a repository with hot reload (D-014). |
| 2026-09-22 | v0.4 clean redesign (D-013): old section requests dropped, one coherent developer structure. |
| 2026-09-22 | v0.2 tagged. Reviewed kamal-portfolio (reference he likes). Built v0.3 developer edition with GSAP + Lenis (D-012). |
| 2026-09-22 | Concept review → v0.2 built from the liked parts (D-011) and published at the v0.1 link. VandiZone and COS OD confirmed as his own; VandiZone featured. |
| 2026-09-22 | Career corrected by Abishek (Syuap intern 6 mo during M.Sc → Digihope 1 yr → Massclick Apr 2026). All 4 concepts now show Digihope, Syuap, VandiZone, Veezzo, Vmark, COS OD, not only Massclick. Republished (v2). |
| 2026-09-22 | Kolam idea dropped (D-010). Four concept sketches built in prototype/concepts/, each with its own palette and type. |
| 2026-09-22 | Prototype v0.1 published (scroll-first per D-009). Palette/type revised to "Threshold" + Anek (D-003r). Awaiting review. |
| 2026-09-22 | Public GitHub repos reviewed; gh still only has Massclick-App (personal login pending). Phase 2 prototype started. |
| 2026-09-22 | Concept, stack, Firebase owner (personal) and GitHub owner (Its-Abishek-01) accepted. |
| 2026-09-22 | Workspace set up (Phase 0). Concept, stack and design system drafted, all `[assumed]` pending review. |
