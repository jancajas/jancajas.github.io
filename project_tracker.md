## Branola review-support pages — 17 November 2026

Owner explicitly authorized this repository and public support/privacy preparation for Branola Voice Notetaker. Added `/page-branola/`, `support.html` and `privacy.html`, with actual native sample screenshots, scoped app identity and inherited studio typography. Existing product/legal routes and unrelated working-tree files are preserved. Public support mailbox is the existing `support@bighippolabs.com`. No App Review submission or automatic public app release is authorized here. Static artifact/local-link/h1 checks passed; five existing legal/support routes are unchanged. Scoped commit 23049c8 was pushed to master with owner publication approval. All three public Branola pages match the prepared source over HTTPS. No cross-browser/viewport audit is claimed. App Store preparation is tracked in the Branola app repository.

# BigHippo Labs project tracker

Updated: 2026-12-23. Durable sources: [PROJECT_MEMORY.md](PROJECT_MEMORY.md).

## Five-app gallery — 23 December 2026

- [x] Owner approved the white product gallery, shared app pages and support directory for publication. Added Grand Theft Cardio’s landing page and linked all five apps.
- [x] Verified the Pages build locally at 320, 390, 768 and 1440 px across all 18 pages. Checked 383 internal references, screenshot enlargement, all 12 timer skins and the original text on all 11 help and legal pages.
- [x] Included the support directory in the Pages build and listed all 18 pages in the sitemap. Retained both versioned workout source archives and the review video.

## Previous release

**Warm Editorial is live and verified.** Release `0b77f69` deployed successfully via GitHub Pages run 41169751610. HTTPS byte comparison passed 15/15 release resources. All three theme previews and the prior refinement source are preserved in GitHub. SEO/AI visibility work remains pending; no App Store changes.

## Completed

- [x] Inspect live homepage and local static site/deployment configuration.
- [x] Identify both app GitHub remotes and public App Store IDs.
- [x] Review current Ghost Reader and Sonar marketing artwork and actual app screenshots.
- [x] Read requested taste-skill, draw three directions, preserve full JSON sheets and seeds.
- [x] Build a choice gallery and three working responsive studies using real screenshots.
- [x] Add source map, product caveats, deployment notes and agent handoff instructions.

## Review deliverables

- [Open choices](docs/redesign/index.html), or local server `http://127.0.0.1:8765/docs/redesign/` while running.
- [Revised studio proposal](docs/redesign/studio.html) — current direction after owner feedback.
- [Reference research and icon options](docs/redesign/studio-revision.md).
- [New icon concept board](docs/redesign/assets/hippo-identity-studies.png).
- [Product gallery](docs/redesign/gallery.html) — superseded shared-product composition.
- [Big name, small studio](docs/redesign/monument.html).
- [Listening room](docs/redesign/dark.html).
- [Design brief](docs/redesign/design-brief.md), [verification](docs/redesign/verification/README.md).

## Owner decisions

- [x] Owner requests distinct product sections, with dedicated app pages preserved.
- [x] Owner requests studio-only attribution; personal name removed from all HTML studies.
- [x] Owner approved revised studio proposal.
- [x] Owner requests new icon proposals independent of the old mascot.
- [x] Owner selected icon A; transparent head asset implemented.
- [ ] Confirm whether the portfolio includes apps beyond Ghost Reader and Sonar. Current studies assume these two.

## Next implementation milestones

- [x] Apply selected direction across homepage and both dedicated app pages.
- [ ] Refresh Ghost Reader naming/screenshots; verify every feature/access claim and localized pricing strategy.
- [ ] Review Sonar screenshots and App Store privacy URL consistency.
- [ ] Select an approved short audio/video demo, if wanted, with transcript and user-initiated playback.
- [ ] Preserve all legal/support URLs and confirm content remains accurate.
- [x] Optimize Ghost Reader images; self-host fonts with source/license records; add page metadata and favicon.
- [ ] Keyboard, reduced motion, contrast, responsive and link checks across final production routes.
- [x] Restrict deployment artifact using `scripts/build-site.sh`; workflow uploads `_site`.
- [x] Owner authorized deployment; push, Pages success and live routes verified.

## Known context and risks

Old homepage has gradient orbs, app cards, low-contrast text and an offscreen mobile carousel. Taste-skill baseline: 10 FAIL / 9 WARN (design-specific findings, not ten functional bugs). Ghost Reader website is older than current artwork and listing; “no limits” needs qualification against daily free allowance. Live Apple data may be cached; dated store reads are not fresh App Store Connect checks. A source repo remote does not establish public access.

Existing `.DS_Store`, `.bg-shell/`, untracked Ghost Reader screenshots and `src/images/hippo-big-nose.png` predate this task; preserved. App repositories were read only. New deliverables are scoped to root Markdown files and `docs/redesign/`.

## Earlier verification (initial three concepts; not the revised studio page)

Final three concept inspections at 1440, 768 and 390 px each pass **0 FAIL / 2 WARN**; warnings and visual-review limitations are explained in `docs/redesign/verification/README.md`. Source lint passes 0 FAIL / 0 WARN. All local HTML asset/link paths resolve; copied Ghost Reader UI images match originals 3/3 by SHA-256. Direct file opening of the choice gallery works. `git diff --check` passes. All final concept viewport screenshots were inspected. Subjective final concept scores: Gallery 7.3, Monument 7.3, Dark 7.0; no production-ready or independent-review claim.

## Revised studio proposal verification

- `studio.html` / `studio.css` implement the owner’s one-product-per-section request; no owner name in public-facing proposal copy. New icon board is preserved under `docs/redesign/assets/hippo-identity-studies.png` and shown in the selection gallery.
- Browser checks at 1440, 768 and 390 px: no document horizontal overflow; all images loaded. Desktop, tablet and phone screenshots visually reviewed; mobile headline line breaks/spacing corrected and phone re-captured.
- Both Explore actions verified to target the existing dedicated app routes. All five proposal HTML files’ local resource/link paths resolve; personal name absent from all five HTML files. `git diff --check` passes.
- This revision used targeted browser checks, not the full taste-skill scoring inspector; previous 0-FAIL claims apply only to the original three studies. No final accessibility audit, production redesign, deployment, or vector-logo readiness is claimed.
- Icon board is a generated brainstorming artifact. Recommendation B is provisional; no icon approved or installed.

## Built-site verification — 2026-10-30

- Built explicit public artifact with `sh scripts/build-site.sh /private/tmp/hippo-production-site`; all HTML local image/link paths resolve. Research docs excluded.
- Chromium checks across homepage, Ghost Reader and Sonar at 1440, 768 and 390 px: **9/9** with no horizontal document overflow, zero broken images, one h1 each and Switzer loaded. Desktop and phone full-page screenshots visually inspected.
- Legal/support originals match HEAD byte-for-byte **5/5**. `git diff --check` passes. Personal name and old unlimited-access claims absent from the three new marketing pages.
- Native FAQ opens; keyboard Tab reaches Skip to content. Focus styling and reduced-motion overrides implemented. No comprehensive screen-reader or cross-browser audit claimed; no full taste-skill inspector score claimed for this approved implementation.
- Preview artifact: http://127.0.0.1:8766/ . No push/deployment. Original study remains available separately; production source is root index.html and the two app index.html files.
- Imagegen extraction prompt: “Extract and faithfully reproduce ONLY icon A ... preserve broad muzzle, upright ears, eyes and two white nostrils ... transparent padding ... no labels ...”. Built-in imagegen used; output saved in `src/images/hippo-mark.png`. Raster asset, not a vector export.


## SEO and AI search visibility — requested follow-up

Priority: after deployment. This work is **pending**, not claimed complete.

Existing foundations: unique titles/descriptions, canonicals, semantic crawlable HTML, internal app links, sitemap.xml, permissive robots.txt, responsive layouts, local fonts and optimized screenshots.

- [ ] Run Lighthouse on live homepage and both app pages; resolve relevant SEO, performance, accessibility and layout-shift findings.
- [ ] Inspect Google Search Console ownership/access; submit sitemap and inspect indexing/canonicals. Requires appropriate account access; do not mark submitted without readback.
- [ ] Review titles, headings and factual product copy against actual reader/narration/voice-cloning searches.
- [ ] Add accurate Organization and SoftwareApplication structured data where helpful; validate it. Do not invent prices, ratings or reviews.
- [ ] Check Googlebot/Bingbot and AI search crawler access on live routes, including meta/header directives. Treat search crawling separately from model-training consent.
- [ ] Improve clear, attributable product explanations and useful FAQ answers; keep supported platforms, purchase access and App Store links consistent.
- [ ] Evaluate Bing Webmaster Tools and indexing support where account access allows.
- [ ] Establish search traffic/indexing baseline, then track actual referrals and AI citations where observable. Eligibility is not a guarantee of visibility.

Reference: [Google AI features and your website](https://developers.google.com/search/docs/appearance/ai-features). Google says ordinary SEO fundamentals apply, with no special AI markup requirement. Terms AEO/GEO describe this visibility work; no unsupported ranking promises or mandatory llms.txt claim.

## Deployment — owner authorized 2026-10-30

Release commit `d8d2030e54e836909f2a965042cf0dad7061e02c` pushed to `origin/master`. [Pages run 40984159774](https://github.com/jancajas/jancajas.github.io/actions/runs/40984159774) completed **success**. HTTPS byte comparison verified **11/11** live resources: homepage, both app pages, robots.txt, sitemap.xml, icon A, and five existing legal/support files. Scope includes approved redesign, icon A, production assets, public-artifact build and project handoff files. Unrelated user screenshots, mascot variants, .DS_Store and .bg-shell files excluded from staging.

## Taste Skill refinement — 2026-10-31

Owner selected preserve-brand refinement of layout, screenshots, navigation and mobile UX. Implemented compact progressive mobile menu, active page links, screenshot viewer, larger mobile player, reserved image dimensions, app-page jump links and local terms/privacy links. Taste Skill is the primary design authority in AGENTS.md.

Local review: http://127.0.0.1:8767/ . **Not pushed/deployed.** Prior live release remains unchanged. Full brief, prompt example, final critique, inspector exceptions and reports: `docs/redesign/taste-refinement-2026-10-31/README.md`. Lint 0 FAIL/0 WARN; browser inspector 0 FAIL with documented picture-count exception, homepage 2 WARN/app pages 1 WARN. Three widths checked, no overflow; local resources resolve in eight public HTML pages. Menu/dialog Escape verified; final screenshots visually inspected. SEO/AI search work remains pending.

## Three theme studies — 2026-10-31

Owner requested distinct color/type/layout alternatives. Built Quiet Studio, Bold Independent and Warm Editorial, each with homepage and dedicated Ghost Reader/Sonar preview pages. Comparison: http://127.0.0.1:8768/docs/redesign/theme-studies/ . Files/verification/critique: `docs/redesign/theme-studies/README.md`. Real screenshots and approved icon preserved. Owner selected **Warm Editorial** and requested all previews retained; no deployment. Earlier refinement source archived before applying the selected theme.


## Warm Editorial implementation — 2026-10-31

- [x] Owner selected Warm Editorial; preserve all three theme studies for future reference/switches.
- [x] Apply selected palette, Gambarino/Switzer type and editorial campaign composition across homepage and both app pages, retaining the earlier menu/viewer, full FAQ/access copy, metadata and icon A.
- [x] Save prior refinement source snapshot, all theme previews/direction sheets/screenshots, and a [design archive/switching guide](docs/redesign/DESIGN_DIRECTIONS.md).
- [x] Build public artifact; inspect all three final pages at 1440/768/390: **0 FAIL**, homepage 3 WARN, app pages 2 WARN each. All 18 final screenshots visually reviewed. Source lint 0 FAIL/0 WARN. All local targets resolve in 8 public pages; legal/support files unchanged 5/5. Menu/dialog Escape focus return and reduced-motion suppression verified.
- [x] Publish selected theme. Release `0b77f69` deployed successfully; live HTTPS resources verified 15/15. SEO/AI visibility work remains pending.

Built preview: http://127.0.0.1:8769/ . Preserved theme comparison: http://127.0.0.1:8768/docs/redesign/theme-studies/ . [Full verification, warnings and subjective critique](docs/redesign/warm-editorial-2026-10-31/README.md). No new App Store claims or changes.


## Warm Editorial release — 2026-10-31

Owner explicitly requested pushing the selected theme live. Release includes the three production marketing pages, shared CSS/JS, self-hosted Gambarino, all three preserved theme studies, prior refinement source, verification artifacts and project handoff notes. Unrelated local files excluded. GitHub Pages and HTTPS verification complete; see the live release record below.


## Warm Editorial live release — 2026-10-31

Owner authorized publishing. Release `0b77f693fb70d2a3b1845505495646f17d946d3e` pushed to `origin/master`. [GitHub Pages run 41169751610](https://github.com/jancajas/jancajas.github.io/actions/runs/41169751610) completed **success** for that exact commit. Verified live over HTTPS: **15/15** resources match the clean committed build by SHA-256: homepage, both app pages, CSS/JS, Gambarino/Switzer fonts, icon A, robots/sitemap and all five legal/support files. Verification record: `docs/redesign/warm-editorial-2026-10-31/live-verification.json`.

All three theme studies and prior refinement source are committed in GitHub and excluded from the public artifact. Unrelated `.DS_Store`, `.bg-shell/`, three supplied historical screenshots and `hippo-big-nose.png` remain local and uncommitted. SEO/AI visibility work remains pending. No App Store changes.

### Grand Theft Cardio release pages

- Added the Cardio support and privacy routes to the Pages build and sitemap. The app offers on-device workout logging, local backups and an optional StoreKit tip.

### Grand Theft Cardio build 76 source download

- [x] Stage the audited source archive for the existing `/page-cardio/` route. Verify the SHA-256 digest in the staged Pages artifact and preserve the current support and privacy pages.
- App release status and public download verification are recorded in the Cardio release handoff. This website change publishes the build 76 source snapshot.

### Grand Theft Cardio build 77 source download

- [x] Stage the audited build 77 source archive for the in-app Source code link. Verified the staged GitHub Pages archive against the audited copy.

### Multiple Timer local release preparation — 20 December 2026

- [x] Prepare product, support and privacy pages, homepage campaign, navigation, sitemap and Pages allowlist using the current `23f0103` master source. Use genuine simulator screenshots, existing studio art and shared typography. No App Store link until release.
- [x] Build the scoped local site artifact. Previously built 56 files were byte-identical, except intended homepage and sitemap updates. All four affected HTML pages passed four viewport widths (320, 390, 768, 1440), local image loading, no horizontal overflow, mobile menu, screenshot dialog, support disclosure and no-JavaScript fallback.
- [ ] Confirm final public identity, privacy disclosures against the signed binary, and mailbox operation. Publish through the separate authorized Pages release milestone and verify HTTPS routes.

- [x] Refresh the local Multiple Timer product draft for the seven native dial skins. Added four genuine phone captures, revised the Plus offer and preserved the Warm Editorial gallery. Verified the 76-file isolated build, four responsive widths across the four affected pages, screenshot viewer, menu, disclosure and no-script fallback.

- [x] Apply the owner-selected Siren Blue app icon to the local product draft.

### Multiple Timer route review — 22 December 2026

- [x] Rename the proposed route to `/multiple-timer/`, including support, privacy, canonical URLs, homepage navigation, sitemap and the Pages build allowlist. Refresh the 13 screenshot derivatives and show a fresh Silver first-launch capture.
- [x] Verify the 77-file Pages artifact from the revised patch. All 93 local links and 11 sitemap URLs resolved; four routes passed at 320, 390, 768 and 1440 px, including menu, screenshot viewer, support disclosure and no-script navigation.
- [x] Owner reviewed and approved publication of the revised white design on 22 December 2026.

- [x] Add a rotating product hero showing all twelve real native timer skins. Verified 12-slide cycling, wraparound, keyboard navigation, pause/resume, hover pause, image enlargement, responsive widths, reduced motion and no-script Silver fallback.

### White Multiple Timer product page — 22 December 2026

- [x] Run current Taste Skill 2.6 (`bada7b7`) for the white, product-led design. Review the owner-linked Timer product page, take the showcase direction and use the supplied, licensed Instrument Sans. Keep the site concise with four content groups and authentic screenshots.
- [x] Fix carousel layout motion and remove the visible play/pause button. Chrome and WebKit measured 0 px displacement of the heading, frame, controls and following content through all twelve transitions at 1440 px and repeated transitions at 320, 390, 768 and 1859 px. Manual navigation, hover pause, keyboard controls, enlargement, reduced motion and no-script fallback passed.
- [x] Taste Skill final `look.mjs --full` completed with zero FIX findings across 1440, 1024, 768, 390 and 320 px. The depth review is acknowledged because the owner specifically requested a succinct page. The reported desktop scroll length dropped from 4736 to 1981 px.
- [x] Owner approved the revised cache-corrected local preview for production deployment on 22 December 2026.

- [x] Correct a Safari stale-asset preview mismatch reported by the owner. Added content-version query strings to every reference to the product stylesheet, font stylesheet and carousel script, and set the temporary local server to return no-store headers. WebKit at 1113 × 1161 received the versioned files with HTTP 200 and showed a white background, Instrument Sans, a 290 × 631 px screenshot frame and unchanged heading/frame geometry during the crossfade.

### Multiple Timer publication approval — 22 December 2026

- [x] Owner authorized publication at `/multiple-timer/`. Verify the public build and HTTPS after deployment; retain the support and privacy routes and keep the App Store download action pending public release. Corrected the support Plus description to match ten premium skins.

- [x] 22 December 2026: owner confirmed US$2.99 lifetime purchase for ten extra skins only. Updated the product and support copy to confirm all timing and board features are free. Verified the 82-file Pages build with both product and support wording. Live deployment verification pending.
