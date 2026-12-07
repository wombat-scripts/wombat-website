# Changelog

All notable changes to the Wombat Home Loans website project.

Format: most recent at top. Each entry: date, phase, summary, files touched.

---

## 2026-12-07. Design drift: Calendly colours, logo wordmark, tag contrast

`/book/` passes cream, ink, and clay into the Calendly inline widget (`background_color`, `text_color`, `primary_color`) along with the existing hide flags. The event URL is unchanged. The logo wordmarks in the three SVGs are outlined from Kollektif Bold and Kollektif, so the lockup no longer falls back to a device serif when the SVG is an image. Legacy `--navy`, `--steel`, and `--gold` stay as documented warm aliases. The unused cold dark-mode palette is gone. Homepage article category labels use oak-deep so 12px text on cream clears 4.5:1. `/tools/` is still a 404; nothing on the site links there (the homepage Tools row is an anchor, and the calculators hub is `/calculators/`).

**Files changed:** `src/book.njk`, `src/assets/logo.svg`, `src/assets/logo-horizontal.svg`, `src/assets/logo-horizontal-white.svg`, `src/_includes/css/styles.css`

## 2026-11-30. LVR calculator: Buying with savings mode

Third mode on /calculators/lvr/: savings minus NSW stamp duty (FHB aware) and a fee allowance gives the real deposit, the highest price at or under 80% LVR, an optional target-price check and a price table. Reuses `dutyEngine`; new pure `savingsEngine`. Courtney's final copy (30 Nov 2026). Files: `src/calculators/lvr.njk`, `src/assets/js/calculators.js`, `src/_includes/css/styles.css`, `tests/savings-lvr.test.js`. NSW FHB concession in `fhbDuty` now uses the statutory Duties Act s78A(2) form (N − (1,000,000 − V)/200,000 × D), shared with /calculators/buying-costs/.

---

## 2026-10-12. Property IQ accepts a suburb

The address field takes a street or a suburb such as Gosford NSW. Up to three suburbs from the postcode list sit ahead of street suggestions. A bare postcode is refused. Once the report loads, the page says you can keep asking questions.

**Files changed:** `src/property-iq.njk`, `src/assets/js/property-iq.js`, `.eleventy.js`, `netlify/functions/handover-address-lib.mjs`, `netlify/functions/pifi-handover-lib.mjs`, `netlify/functions/address-suggest.mjs`, `netlify/functions/address-suggest-lib.mjs`, `netlify/data/au-localities.generated.mjs`, `scripts/build-au-localities.mjs`, `tests/pifi-handover.test.js`, `tests/address-suggest.test.js`

## 2026-10-12. Article heroes where the photo can carry one

Articles with a thumbnail that works large now set `thumbnailAlt`, which is what turns the in-article hero on. Maps, tiny graphics, the split-house illustration, the euro still life, and the office photo used on three articles are left without a hero. The hero slot is 16:9 with the file's real width and height, `object-fit: cover`, and a 28rem cap, and it is not lazy-loaded.

**Files changed:** `src/_layouts/article.njk`, `src/_includes/partials/article-hero.njk`, `src/_includes/css/styles.css`, `.eleventy.js`, article front matter, flagship article templates, `tests/article-hero.test.js`

## 2026-10-02. Property IQ shows the chat input, and a shorter address hint

After a framed handover, the page scrolls so the bottom of the PropIQ frame and the line under it sit in view. The transcript itself still opens on PiFi's intro. That frame is cross-origin, and the session URL is opened unchanged, so Wombat cannot move the chat to the latest appraisal. Heshan needs PropIQ to do that when a partner session opens. A new tab, used when the frame is refused, is PiFi's page and cannot be scrolled from here either. Same-tab redirect is not used. The address hint now reads "Wait a few seconds for address validation".

**Files changed:** `src/property-iq.njk`, `src/assets/js/property-iq.js`, `src/_includes/css/styles.css`, `tests/pifi-handover.test.js`

## 2026-10-02. Property IQ uses the env API host

Homepage Tools, the footer Tools list, and the nav open `/property-iq/`. The short index and the expanded brief now do too. `pifi-handover` still reads `PIFI_API_HOST` and `PIFI_PARTNER_KEY` from the environment. It accepts an https api host on pifiproperty.com and refuses anything else. A missing host or key still fails closed. The partner key is not in source. The accuracy note under the form is unchanged.

**Files changed:** `netlify/functions/pifi-handover.mjs`, `netlify/functions/pifi-handover-lib.mjs`, `src/llms.txt.njk`, `src/llms-full.txt.njk`, `tests/pifi-handover.test.js`, `tests/llms-feed.test.js`

## 2026-10-02. Property IQ accuracy note is locked

The note under the form now says estimates and sale history come from third-party data, can be incomplete, out of date, or show the wrong property, and are a starting point rather than a valuation, title search, or contract review. Placement is unchanged.

**Files changed:** `src/property-iq.njk`, `tests/pifi-handover.test.js`

## 2026-10-02. Property IQ states where the estimates come from

A short accuracy note sits under the form, and stays there once the report is open, above the credit line. It says the figures come from PropIQ via third-party data, can lag a recent sale, and are not a valuation or financial advice.

**Files changed:** `src/property-iq.njk`, `src/_includes/css/styles.css`, `tests/pifi-handover.test.js`

## 2026-10-02. llms-full.txt, Gosford geo, Umami conversions

`/llms.txt` is the short index and links to `/llms-full.txt`. The expanded brief carries the office address (Suite 1, 86 Mann St, Gosford NSW 2250), CRN 559744, ACL 561324, calculators, flagship article summaries, a one-line summary for every other article, and the public URL list. `/property-iq/` is not listed: production returns 404 and it is not in the live Tools nav. Sitewide FinancialService geo moves from the old Beecroft pin (-33.7511, 151.0759) to the Masons Building centroid at 86-88 Mann Street (-33.427413, 151.341382). AggregateRating stays 4.9 from 13. Umami: `book_strategy_scheduled` when Calendly posts `calendly.event_scheduled`, `stop_renting_callback_success` beside the existing callback event, and `middle_factfind_click` on any middle.finance link.

**Files changed:** `src/llms.txt.njk`, `src/llms-full.txt.njk`, `src/robots.txt.njk`, `src/sitemap.xml.njk`, `src/_layouts/base.njk`, `src/book.njk`, `src/stop-renting.njk`, `src/assets/js/scripts.js`, `.eleventy.js`, article llms tests, `tests/llms-feed.test.js`

## 2026-10-01. Property IQ remembers recent addresses

Picking a suggested address stores it on this browser, up to 10, newest first. Focusing the address box shows that Recent list. Typing a street brings back the live suggestions. The list is not sent to analytics or PiFi until the form is submitted. On the idle form, the cream gap between the intro and the card is closed. The embedded report spacing is unchanged, and the credit line still sits clear of the form.

**Files changed:** `src/assets/js/property-iq.js`, `src/_includes/css/styles.css`, `tests/address-suggest.test.js`, `tests/pifi-handover.test.js`

## 2026-10-01. Property IQ opens on the form

`/property-iq/` starts on the address form. A saved report is put back in the frame only for an hour, so Back from the calculator in the same sitting still works. An older save, or one with no timestamp, is cleared and the form stays up. The recovery card is only for a report that was already open and then failed. The credit line sits further under the form, and the email field is white.

**Files changed:** `src/assets/js/property-iq.js`, `src/_includes/css/styles.css`, `tests/pifi-handover.test.js`

## 2026-10-01. Property IQ does not embed an expired report

PiFi does not say how long a report link lasts. A saved embed is restored only for 24 hours. An older save, or one stored before that timestamp, does not load the frame. The page shows a recovery card instead: Start another report, and Book a strategy call. If the frame can be read and it says the link will not open, the frame is removed and that same card is shown. Start another report still clears the saved link.

**Files changed:** `src/property-iq.njk`, `src/assets/js/property-iq.js`, `src/_includes/css/styles.css`, `tests/pifi-handover.test.js`

## 2026-10-01. Property IQ polish before live

The credit line sits further under What's next. The tall blank between the intro and the report is gone once the form hides, and the email line sits just under the frame: "A link to the report will also arrive by email." Coming back to a saved report shows a way out, because that link can expire and PiFi's page cannot be read from here. Start another report clears the saved link and brings the form back. Book a strategy call stays next to it. The preview Tools links already go to `/property-iq/`. Production is unchanged.

**Files changed:** `src/property-iq.njk`, `src/assets/js/property-iq.js`, `src/_includes/css/styles.css`, `tests/pifi-handover.test.js`

## 2026-10-01. Property IQ remembers the report for this tab

What's next now points at the repayments calculator. The starting-point line sits under the buttons. A successful handover is kept in sessionStorage (report url and embed flag only). Coming back to `/property-iq/` restores the frame or Open my report. Start another report clears it, and a failed handover clears it too.

**Files changed:** `src/property-iq.njk`, `src/assets/js/property-iq.js`, `src/_includes/css/styles.css`, `tests/pifi-handover.test.js`

## 2026-10-01. Property IQ shows What's next after a report

Once handover succeeds, a warm strip sits under the embedded report or the new-tab success card. It offers a strategy call at `/book/` and the existing borrowing power calculator. The PropIQ range is named as a starting point, not advice. The embed stays in place.

**Files changed:** `src/property-iq.njk`, `src/assets/js/property-iq.js`, `src/_includes/css/styles.css`, `tests/pifi-handover.test.js`

## 2026-10-01. Property IQ keeps the report on the Wombat page

Same-tab redirect left people on PiFi with no way home. After handover, the page stays on `/property-iq/`. If a header probe says the report URL can be framed, it is shown in an iframe under the Wombat nav. If the probe says no, or the frame errors or does not load within 12 seconds, the report opens in a new tab and this page shows Open my report. The email still goes out without holding the page.

Checked 1 Oct 2026: `qa.pifiproperty.com` sends no `X-Frame-Options`. The enforcing CSP has no `frame-ancestors`. `frame-ancestors 'self'` is report-only, so Chrome still framed the report and left the parent page in place. A site that refuses frames (github.com) fires the same iframe `load` event, so the browser cannot tell those apart. The probe reads enforcing headers only. If that report-only rule is later enforced, the page opens a new tab. The live PiFi host was not checked and may differ.

**Files changed:** `src/property-iq.njk`, `src/assets/js/property-iq.js`, `src/_includes/css/styles.css`, `netlify/functions/pifi-handover.mjs`, `netlify/functions/pifi-handover-lib.mjs`, `tests/pifi-handover.test.js`

## 2026-10-01. Property IQ opens the report in this tab

After PiFi returns a url, the page no longer waits 35 seconds or shows an elapsed clock. The button says Get my report, stays disabled while the handover runs (about 30 seconds at most), then `location.assign` opens that exact url in the same tab. The Resend email still goes out, but it does not hold the redirect. Open my report only appears if the tab does not leave. QA host and partner key are unchanged.

**Files changed:** `src/property-iq.njk`, `src/assets/js/property-iq.js`, `src/_includes/css/styles.css`, `tests/pifi-handover.test.js`

## 2026-09-25. Property IQ success hides the submit button

The submit button uses the shared `.btn` display, so `hidden` did not remove it after a report was ready. Success now adds `is-success` on the form and `is-visible` on the report link. The idle button stays Run my report. The link that appears afterwards says Open my report.

## 2026-09-25. Property IQ shows one Run my report button

The success block used `display: flex`, which overrode the hidden attribute, so a second brown button sat under the form before a report existed. That block stays hidden until handover returns a url. The label is Run my report.

## 2026-09-25. Property IQ button says Run your report

The idle button and the success link both say Run your report. Email me the report is gone. There is a little more space under that button before the fine print.

## 2026-09-25. Property IQ spinner, success spacing, and unit addresses

The busy state uses a clay and oak ring instead of the cog, with the same elapsed clock. After success the submit button hides, the email note sits as quiet text, and Open your report is full width. A typed unit such as `3/9` or `Unit 3/9` stays on the address when a suggestion only has the street number.

## 2026-09-25. Property IQ shows a cog and elapsed time while it waits

While the report is running, the form shows a turning oak cog and an elapsed clock (`0:12`) next to the existing wait line. Both hide on success or error.

## 2026-09-25. Property IQ wait moved into the browser

A 35 second sleep inside `pifi-handover` hit the Netlify plan limit at about 30 seconds and returned HTTP 502. `timeout = 90` in the toml was ignored. The handover function now returns `{ url }` as soon as PiFi answers, with no sleep and no Resend call. The Property IQ page stays busy for 35 seconds, then `propiq-notify` emails the link. If that email does not send, the page still shows Open your report and does not claim the email went out. Heshan may later give a ready signal, and this fixed delay can come out.

## 2026-09-25. Property IQ waits before the report link

After PiFi returns a URL, the function waits `PROPIQ_READY_DELAY_MS` (default 35000) before emailing and before the page shows success. The chat URL does not change when the report finishes, so the wait is so the person lands on the finished report. Heshan may later give a ready signal, and this fixed delay can come out. Superseded the same day: the wait moved to the browser because the function was cut off at about 30 seconds.

## 2026-09-25. Property IQ emails the report

`/property-iq/` is address, email, and consent. The handover function always sends journey `price` and context `just curious`. On success it emails the link with Resend (CC Tom) and stays on the page, with an Open your report link. No auto tab.

## 2026-09-25. Property IQ address suggestions

`/property-iq/` suggests Australian addresses from a server-only Netlify Function (Photon for QA). Picking one fills the handover address string. No provider key in the browser. Homepage Tools card is still a link only.

## 2026-09-25. PropIQ returnUrl is the property page

Handover `returnUrl` is `https://www.wombathomeloans.com.au/property-iq` (www, no trailing slash). QA host and key still come from env only.

## 2026-09-25. Property IQ copy from Demand

Homepage card, `/property-iq/` form, calculators line, and error messages now use Courtney's PropIQ copy. "Just pricing" still sends journey `price`. No em dashes.

## 2026-09-25. Property IQ partner handover (QA)

Homepage Tools card and the footer Property search link now go to `/property-iq/` instead of the direct PiFi listings site. The page collects email, address, journey, optional notes, and consent, then a Netlify Function posts to the PiFi QA handover API using `PIFI_API_HOST` and `PIFI_PARTNER_KEY`. The browser opens the returned url unchanged. Nav and the calculators hub link here as well. QA host only. No partner key in source.

**Files changed:** `netlify/functions/pifi-handover.mjs`, `netlify/functions/pifi-handover-lib.mjs`, `src/property-iq.njk`, `src/assets/js/property-iq.js`, `src/index.njk`, `src/_includes/nav.njk`, `src/_includes/footer.njk`, `src/calculators/index.njk`, `src/_includes/css/styles.css`, `src/_data/site.json`, `src/llms.txt.njk`, `tests/pifi-handover.test.js`, `tests/homepage.test.js`

---

## 2026-09-23. Google rating 4.9/13 and money-page internal links

AggregateRating on the sitewide JSON-LD now matches the Google Business Profile as of 23 Sep 2026: ratingValue 4.9, ratingCount 13 (was 5.0 from 12). Homepage ticket and llms.txt say 4.9 Google. Contextual links, using existing page titles, into the first-home, investor and refinance hubs, the RSU, bank-staff and expat guides, construction pause-repay, the podcast, Just4Fun, and the legal pages. `/landing/expat-home-loans/` and `/stop-renting/` stay unlinked from main content.

**Files changed:** `src/_layouts/base.njk`, `src/index.njk`, `src/llms.txt.njk`, `src/first-home-buyers.njk`, `src/investors.njk`, `src/refinance.njk`, `src/construction/index.njk`, `src/articles/index.njk`, `src/podcast.njk`, `src/book.njk`, related articles, `tests/homepage.test.js`

---

## 2026-09-22. Ads LP: /stop-renting/ callback is the primary path

Light conversion pass. The hero asks for a mobile and a call back, and the self-book path is a quiet text link to `/book/` (Strategy Session). After a successful submit, the panel names the mobile they entered and says Tom will call today (weekdays before 4pm Sydney time) or next business morning. It does not say a calendar slot is booked. `stop-renting-callback` fires only from the success handler, not from the submit button, so a failed validation does not count. `stop-renting-self-book` stays on the real `/book/` links.

**Files changed:** `src/stop-renting.njk`, `src/_includes/css/styles.css`, `tests/stop-renting.test.js`

---

## 2026-09-22. Article: build now, pay later (construction pause-repay)

Courtney-approved explainer on a construction pause-repay facility. During a build, some loans ease repayments. After the build, the full loan usually shows up. Lives at `/articles/build-now-pay-later/`. Date-sorted onto `/articles/`, the homepage scroller, `llms.txt`, and the sitemap.

**Files added:** `src/articles/build-now-pay-later.md`, `tests/build-now-pay-later-article.test.js`

**Files changed:** `src/llms.txt.njk`

---

## 2026-09-21. Internal links into the bank-staff flagship

Natural inbound links to `/articles/lmi-waiver-bank-employees/` from the which-door quiz intro and assumptions. Stronger RSU-article anchor. Second light mention on high-income small deposit. Quiz JS, articles-index card, and homepage polaroid left as they were.

**Files changed:** `src/which-door.njk`, `src/articles/what-your-rsus-are-worth-to-a-bank.njk`, `src/articles/high-income-small-deposit.njk`, `tests/bank-staff-home-loans-article.test.js`

---

## 2026-09-21. Flagship: bank staff home loans (90% no LMI)

Upgraded the thin markdown LMI-waiver article into a flagship `.njk` guide aimed at "bank staff home loans". Same public URL: `/articles/lmi-waiver-bank-employees/`. Short answer, employer-not-title eligibility, staff-package vs broker table, First Home Guarantee comparison, bonus/RSU gotchas, FAQ schema, strategy-session CTA. Old `.md` removed so the collection does not duplicate.

**Files added:** `src/articles/lmi-waiver-bank-employees.njk`, `tests/bank-staff-home-loans-article.test.js`

**Files removed:** `src/articles/lmi-waiver-bank-employees.md`

**Files changed:** `src/llms.txt.njk`, `src/articles/high-income-small-deposit.njk`, `src/assets/js/which-door.js`

---

## 2026-09-18. Ads LP: /stop-renting/ success panel self-book button

After a callback request, the success panel now says “Thanks. We will call you soon to lock in a Strategy Session.”, then a centered “Or”, then a primary button to `/book/` labelled “Book a time with Tom”. The inline “pick a time now” link is gone. Form fields, Netlify form name, validation, and hero copy are unchanged.

**Files changed:** `src/stop-renting.njk`, `src/_includes/css/styles.css`, `tests/stop-renting.test.js`

---

## 2026-09-17. Ads LP: /stop-renting/ social preview photo

`/stop-renting/` now uses Tom's 1200×630 rental photo at `/assets/og-stop-renting.jpg` for `og:image` and `twitter:image`. Sitewide `/assets/og-image.jpg` (headshot) is unchanged. Title still matches the H1; description stays the LP subhead.

**Files added:** `src/assets/og-stop-renting.jpg`

**Files changed:** `src/stop-renting.njk`, `tests/stop-renting.test.js`

---

## 2026-09-17. Ads LP: /stop-renting/ Mateo Meta pilot

Paid-ads landing only at `/stop-renting/`. Form-first hero (Name, Email, Phone) posts to Netlify Forms as `stop-renting-callback` for a speed-to-lead callback. Primary button is Request a callback. Secondary soft link goes to `/book/`. Logo-only header and slim footer (address, ACL, CRN). Organic `/book/` and sitewide CTAs unchanged.

**Files added:** `src/stop-renting.njk`, `src/_layouts/ads.njk`, `tests/stop-renting.test.js`

**Files changed:** `src/_includes/css/styles.css`, `src/llms.txt.njk`

---

## 2026-09-17. Article: paying the auction deposit from your offset

Courtney-approved explainer on using offset cash for an NSW auction deposit. Auction deposit is real money that leaves that day; offset is only where it was sitting. Lives at `/articles/auction-deposit-from-offset/`. Date-sorted onto `/articles/`, the homepage scroller, `llms.txt`, and the sitemap.

**Files added:** `src/articles/auction-deposit-from-offset.md`, `tests/auction-deposit-from-offset-article.test.js`

---

## 2026-09-16. Search Console: one homepage URL, mortgage-ready canonical

Sitemap listed both `https://wombathomeloans.com.au` and `https://wombathomeloans.com.au/`. It now lists the trailing-slash homepage once and skips `/` in the page loop. `/landing/getting-mortgage-ready/` is a noindex stub and Netlify 301s it to `/articles/getting-mortgage-ready/`. The expat landing stays; it is a different page from the expat article. Netlify cannot 301 the bare apex to `/` (same path); Pretty URLs already 301 inner no-slash paths, and www already lands on `/`.

**Files changed:** `src/sitemap.xml.njk`, `src/landing/getting-mortgage-ready.njk`, `netlify.toml`, `tests/canonical-indexing.test.js`

---

## 2026-09-14. Calculator rates can be typed to two decimals

Interest rate fields on `/calculators/` were slider-only at 0.05% steps, so a refinance comparison of 6.39% vs 6.22% was impossible. Each rate now has a typed box (two decimal places) kept in sync with a 0.01% slider. Same treatment on repayments, borrowing power, extra repayments, and offset vs basic (including the premium and savings-account rates). Buying costs and LVR had no rate fields.

**Files changed:** `src/assets/js/calculators.js`, `src/calculators/*.njk`, `tests/calculators-rate-inputs.test.js`

---

## 2026-09-08. Article: buy with a tiny deposit (private equity facility)

Offering-led explainer on buying with a tiny deposit via a 2.5% private equity facility door (HAS SmartShare named as one concrete product in that lane). Not Help to Buy and not the 5% First Home Guarantee. Lives at `/articles/buy-with-a-tiny-deposit/`. Date-sorted onto `/articles/`, the homepage scroller, `llms.txt`, and the sitemap.

**Files added:** `src/articles/buy-with-a-tiny-deposit.md`, `tests/buy-with-a-tiny-deposit-article.test.js`

---

## 2026-09-01. Footer drops the extra Strategy button; 390px pass

The shared footer brand block no longer has a Book a Strategy Session clay button. The homepage book band and the header/nav CTA stay. Phone, email, and Suite 1, 86 Mann St, Gosford NSW 2250 stay in Get in touch. No virtual-office line.

Live 390px: Why Wombat already stacks. Hero Polaroid stays large, padded so rotation, tape and the sticky note sit inside the viewport; `html` is overflow-x clip so page scroll dies. The search overlay panel is sized with `100vw` minus gutters so it cannot push scrollWidth to 421. Reviews band deepens from #f3ead8 to #ecdcc4 so it reads as a band. Review and article peek-carousels are clipped and fade-masked at the right edge (peek stays, no mid-word slice). Prev/next stay 44px; the Google link keeps its own shape on the next row. Footer gets extra end padding so Privacy / Terms / Dispute sit clear of the sticky header. A one-line head rule hides `.nav__links` before the inlined sheet paints, so the mobile menu does not FOUC over the hero. Nav CTA stays. Footer Strategy button stays gone.

**Files changed:** `src/_includes/footer.njk`, `src/_includes/css/styles.css`, `src/_layouts/base.njk`, `tests/homepage.test.js`

---

## 2026-09-01. Homepage layout A (two-up Why Wombat)

Layout-only pass on the Kitchen table homepage. Why Wombat is a 36/64 two-column grid with one taped running Polaroid kept fully in frame (sticky inside the section on desktop, stacked above the bio on small screens). Reviews sit on a warmer paper band with paper-white cards. Articles stay cream, with a 1px oak hairline and extra space above the heading. Live copy, type, logo, hero, notebook, tools, book band, and footer are unchanged.

**Files changed:** `src/index.njk`, `src/_includes/css/styles.css`, `tests/homepage.test.js`

---

## 2026-09-01 — Article: Help to Buy, what it is and what it is not

Gemini-citable explainer on Help to Buy as government shared equity, not a cash grant and not the 5% deposit scheme. Income caps from 1 July 2026, 10,000 places a year, NSW price caps. Lives at `/articles/help-to-buy-what-it-is/`. Date-sorted onto `/articles/`, the homepage scroller, `llms.txt`, and the sitemap.

**Files added:** `src/articles/help-to-buy-what-it-is.md`, `tests/help-to-buy-article.test.js`

---

## 2026-08-28 — Article: deposit bonds for first home buyers

New first-home explainer on deposit bonds at auction. A House Hunting Bond can stand in at exchange. It is not cash at settlement, not a home loan, and not genuine savings. Lives at `/articles/deposit-bond-first-home/`. Date-sorted onto `/articles/`, the homepage scroller, `llms.txt`, and the sitemap.

**Files added:** `src/articles/deposit-bond-first-home.md`, `tests/deposit-bond-article.test.js`

---

## 2026-08-26 — Tools scroller + quiz in Tools; footer address

Homepage Tools reuses the Articles/Reviews horizontal scroller (snap, prev/next). The Which door quiz card moves into that row as the third card, with its existing copy and “Get started in 2 minutes” CTA. The standalone quiz block under Book is gone. Footer keeps Suite 1, 86 Mann St, Gosford NSW 2250 and drops the virtual-office / postal disclaimer. Podcast, Wrap, and LinkedIn stay off the homepage.

**Files changed:** `src/index.njk`, `src/_includes/css/styles.css`, `src/_includes/footer.njk`, `tests/homepage.test.js`

---

## 2026-08-26 — Calculators hub is calculators only, with hover previews

`/calculators/` drops the quiz and Building vs buying cards (those stay on the homepage Tools row and their own URLs). Seven calculator cards remain, each led by a real UI crop in the existing Polaroid/index-card treatment that scales on hover. Nav label is Calculators. The eyebrow rule prefix is gone site-wide so CALCULATORS / REPAYMENTS / OFFSET no longer read as an em dash.

**Files changed:** `src/calculators/index.njk`, `src/_includes/nav.njk`, `src/_includes/css/styles.css`, `src/images/calc-previews/*.webp`, `tests/calculators-hub.test.js`, `tests/construction-hub.test.js`, `tests/homepage.test.js`

---

## 2026-08-26 — Kitchen table visual system

Signed-off Type C skin shipped on a branch so main stays navy until merge. Homepage rebuilt to the Kitchen table mockups (Polaroid hero, stamped tickets, index cards, one Why Wombat Polaroid, lined notebook, taped article Polaroids, two static tool cards, quiz after the book band). Global tokens, header, footer, buttons, cards, forms, tools and article templates now use cream / ink / oak / dusty clay with Zilla Slab and IBM Plex Sans. Em dashes stripped from visible copy. Podcast section and Wombat Wrap stay off the homepage (footer still links both). Inner-page carousels restyled only.

**Files changed:** `src/_includes/css/styles.css`, `src/index.njk`, `src/_includes/nav.njk`, `src/_includes/footer.njk`, `src/_layouts/base.njk`, `src/_layouts/article.njk`, fonts under `src/assets/fonts/`, plus inner pages, calculators, and `tests/homepage.test.js`

---

## 2026-08-25 — Who I help: payslips, first home, next move

Who I help H2 is now “Complicated payslips. A first home. The next move.” First-home card leads on base-plus-bonus and lender policy, not RSUs or ESS. Other three cards, FAQ bonus/RSU question, and the RSU article left as-is.

**Files changed:** `src/index.njk`, `tests/homepage.test.js`

---

## 2026-08-25 — Business address on contact/legal only

Registered/postal address (Foundry Cowork virtual office) added in the footer Get in touch line, the terms Contact block, and the existing JSON-LD PostalAddress. No homepage visit-us or map. Sydney based / Sydney local / Beecroft story unchanged. Privacy has no Contact block, so it was left alone.

**Files changed:** `src/_data/site.json`, `src/_includes/footer.njk`, `src/terms.md`, `src/_layouts/base.njk`

---

## 2026-08-25 — Homepage: All tools control, drop quiet Wrap

Tools slider next/scroll-forward control now reads “All tools” (same slide behaviour, no new /tools page). Quiet Wombat Wrap text link under the book CTA is gone; the Wrap card stays in the Tools slider. Footer Wrap link now goes to the Kit newsletter.

**Files changed:** `src/index.njk`, `src/_includes/footer.njk`, `tests/homepage.test.js`

---

## 2026-08-25 — Homepage order + stop promoting SMSF property loans

Locked homepage order: hero (headline + two buttons), proof strip, lender row, video, Who I help, Why Wombat, How it works, Reviews, Articles, Tools slider, Podcast, FAQ, Book, then a quiet Wombat Wrap text link. Mid-page Wrap form is gone. Tools uses the same prev/next carousel as podcast (three cards visible, the rest on the next slide). SMSF lending offer removed from homepage, footer, default meta/OG, JSON-LD and the calculators hub. Reviews, guest bios, KiwiSaver transfer notes and older changelog entries left as-is.

**Files changed:** `src/index.njk`, `src/_includes/footer.njk`, `src/_layouts/base.njk`, `src/calculators/index.njk`

---

## 2026-08-24 — Copy: cash timeline, quiz door is open

Public name of the NSW house-and-land tool is now cash timeline, not cash walk or the walk. Quiz heading is “Which door is actually open?” URLs, duty math, LVR chips, and 6.5% default are unchanged.

**Files changed:** `src/construction/index.njk`, `src/construction/house-and-land-cash.njk`, `src/tools/house-and-land-cash.njk`, `src/which-door.njk`, `src/index.njk`, `src/calculators/index.njk`, `src/llms.txt.njk`, `src/assets/js/house-and-land-cash.js`, `src/assets/js/house-and-land-cash-math.js`, `src/assets/js/which-door.js`, `src/articles/high-income-small-deposit.njk`, `src/articles/kiwisaver-australian-deposit.njk`, `src/_includes/css/styles.css`, `tests/construction-hub.test.js`, `CLAUDE.md`

---

## 2026-08-24 — Cash walk: LVR bands, indicative 6.5%, no bare HIA

Walk LVR is now 70 / 80 / 90 / 95 (default still 90). Annual rate defaults to 6.5% and is labelled indicative only; clear the field to skip IO and P&I. UI copy says Housing Industry Association, not the bare acronym.

**Files changed:** `src/construction/house-and-land-cash.njk`, `src/assets/js/house-and-land-cash-math.js`, `src/assets/js/house-and-land-cash.js`, `tests/house-and-land-cash.test.js`, `tests/construction-hub.test.js`

---

## 2026-08-24 — Construction hub: building vs buying

Buyer-framed mini hub at `/construction/`. Finished home vs building, three build types, a visible comparison table, and the spec fixture as a labelled example. The NSW cash walk moves to `/construction/house-and-land-cash/`. `/tools/house-and-land-cash/` 301s to the walk. Homepage Tools, `/calculators/`, footer, and `llms.txt` now point at the hub. Extra walk inputs default open. Calculators closer says Strategy Session.

**Files added:** `src/construction/index.njk`, `src/construction/house-and-land-cash.njk`, `tests/construction-hub.test.js`
**Files changed:** `src/tools/house-and-land-cash.njk` (redirect stub), `src/_includes/css/styles.css`, `src/_includes/footer.njk`, `src/_includes/calc-cta.njk`, `src/calculators/index.njk`, `src/index.njk`, `src/llms.txt.njk`, `src/assets/js/house-and-land-cash.js`, `netlify.toml`, `package.json`, `CLAUDE.md`

---

## 2026-08-24 — Tool: NSW house and land cash walk

Client-side cash-timing estimator at `/tools/house-and-land-cash/`. Shows when a buyer writes a cheque on a two-contract NSW house-and-land package, and whether they run out of cash. Not an approval, not a max-loan, not a lender comparison. NSW 2026/27 duty on land only; FHBAS concessional band does not invent a dollar. Listed next to the which-door quiz on `/calculators/`, homepage Tools, footer Tools, and `llms.txt`. Not in the homepage hero.

**Files added:** `src/tools/house-and-land-cash.njk`, `src/assets/js/house-and-land-cash-math.js`, `src/assets/js/house-and-land-cash.js`, `tests/house-and-land-cash.test.js`
**Files changed:** `src/_includes/css/styles.css`, `src/_includes/footer.njk`, `src/calculators/index.njk`, `src/index.njk`, `src/llms.txt.njk`, `package.json`

---

## 2026-08-24 — Hug the Calendly iframe on /book/

The booking embed no longer uses a 1150px height floor. Official `widget.js` with `data-resize=true` sizes the iframe to the calendar and time slots. A 700px min-height keeps the month visible before the first resize so a date pick does not leave a dead white band above the Middle link.

**Files changed:** `src/book.njk`, `src/_includes/css/styles.css`

---

## 2026-08-24 — Point /book/ at the live Calendly event slug

Tom renamed the live Calendly event to `strategy-session`. The previous event slug 404s and Calendly does not redirect. `site.calendlyEvent` now uses `https://calendly.com/tom-wombathomeloans/strategy-session`. `/book/` still embeds it with `hide_event_type_details=1` and `hide_gdpr_banner=1`.

**Files changed:** `src/_data/site.json`, `CLAUDE.md`, `docs/briefing.md`

---

## 2026-08-21 — Visual lift for the which-door quiz

Navy progress band with five door marks that fill as you answer, solid navy answer chips, a gold-stamp result reveal (320ms fade/slide), dimmed closed doors, and a navy homepage Tools card so the quiz does not look like the newsletter tile. Brand tokens only. No stock photos. Generic door names unchanged.

**Files changed:** `src/which-door.njk`, `src/assets/js/which-door.js`, `src/index.njk`, `src/_includes/css/styles.css`

---

## 2026-08-21 — De-brand which-door quiz and put it on the homepage

Quiz results, assumptions and on-page copy now name solution types, not products or lenders: standard 20% deposit loan, occupation LMI waiver at about 90%, government 5% first-home scheme, shared-equity / second-mortgage deposit help, and borrowed-deposit / deposit-boost second loan. Housing Australia stays as the scheme operator. Homepage Tools adds a quiz card; the hero “Get started in 2 minutes” link now goes to `/which-door/` instead of the Middle fact-find. Article pages left alone.

**Files changed:** `src/which-door.njk`, `src/assets/js/which-door.js`, `src/index.njk`

---

## 2026-08-20 — Tool: Which door can you actually walk?

Client-side deposit-path quiz at `/which-door/`. Five questions, one primary door (20% loan, 90% LMI waiver, government 5% scheme, or HAS/OwnHome), `/book/` CTA, no email capture. Listed first on `/calculators/`, added to `llms.txt`, linked from the two deposit articles.

**Files added:** `src/which-door.njk`, `src/assets/js/which-door.js`
**Files changed:** `src/_includes/css/styles.css`, `src/calculators/index.njk`, `src/llms.txt.njk`, `src/articles/high-income-small-deposit.njk`, `src/articles/kiwisaver-australian-deposit.njk`

---

## 2026-08-20 — Article: KiwiSaver as an Australian deposit

New Gemini-citable article answering whether KiwiSaver can be used as an Australian house deposit. Covers the closed New Zealand first-home withdrawal, the transfer-plus-FHSS path, the $15,000 yearly cap, FAQ, sources, and `/book/` CTA. Lives at `/articles/kiwisaver-australian-deposit/`. Date-sorted onto `/articles/`, the homepage scroller, `llms.txt`, and the sitemap.

**Files added:** `src/articles/kiwisaver-australian-deposit.njk`

---

## 2026-08-20 — Article: high income, almost no deposit

New Gemini-citable article for high earners with almost no Australian deposit. Four real 2026 paths (5% scheme, 90% LMI waiver, HAS SmartShare, OwnHome Deposit Boost), worked $1 million comparison, FAQ, sources, and `/book/` CTA. Lives at `/articles/high-income-small-deposit/`. Date-sorted onto `/articles/`, the homepage scroller, `llms.txt`, and the sitemap.

**Files added:** `src/articles/high-income-small-deposit.njk`

---

## 2026-08-19 — Demand path: /book/ plus first-home, investor and refinance landings

Chrome CTAs now go to `/book/` in the same tab (no Calendly profile links). `/book/` embeds the live Strategy Session event (30 minutes, Google Meet). New top-level landings at `/first-home-buyers/`, `/investors/` and `/refinance/` (not under `src/landing/`). `{% cta %}` points at `/book/`; outline variant maps to `btn--ghost`. `site.json` sets `calendly` to `/book/` and `calendlyEvent` to the live URL. Homepage drops SMSF from title/meta, Middle CTA is `btn--text`, process/closing copy is 30 minutes on Google Meet. Footer adds Instagram. `llms.txt` repositioned for corporate professionals; FIRB articles dropped from that file.

**Files added:** `src/book.njk`, `src/first-home-buyers.njk`, `src/investors.njk`, `src/refinance.njk`
**Files changed:** `.eleventy.js`, `src/_data/site.json`, `src/_includes/nav.njk`, `src/_includes/footer.njk`, `src/_includes/calc-cta.njk`, `src/index.njk`, `src/llms.txt.njk`, `src/podcast.njk`, `src/404.njk`, `src/just4fun.njk`, `CLAUDE.md`

---

## 2026-07-08 — Calculators v2: buying costs, LVR, offset vs basic

Three new calculators. (1) **Stamp duty & cost of buying** (`/calculators/buying-costs/`) — duty for all 8 states/territories with FHB exemptions/concessions, owner-occupier vs investor rates (QLD home concession, VIC PPR, ACT owner-occ tables, NT formula, NSW premium duty), plus government fees, legals and inspections. All rates live in `src/_data/stampduty.json` with per-state `lastReviewed` dates and official-calculator links shown on the page — review the file annually after state budgets. Rates verified against official sources 8 July 2026 (incl. NSW 2026–27 CPI-indexed brackets, TAS FHB exemption ending 30 June 2026, ACT HBCS cap removal from 1 July 2026). (2) **LVR** (`/calculators/lvr/`) — buy/refinance modes, pricing-band ladder, LMI flag, distance-to-next-band nudge, link to the bank-employee LMI waiver article. (3) **Offset vs basic** (`/calculators/offset-vs-basic/`) — models the offset rate premium + fee against a savings account (after tax) or redraw, with a bisection-solved break-even offset balance.

**Files added:** `src/calculators/buying-costs.njk`, `lvr.njk`, `offset-vs-basic.njk`, `src/_data/stampduty.json`
**Files changed:** `src/assets/js/calculators.js` (three new modules + duty engine), `src/assets/css/styles.css` (LVR ladder, wrapping seg control), `src/calculators/index.njk` (three new hub cards), `src/llms.txt.njk`, `src/_layouts/base.njk` + all calculator pages (asset version bump to ?v=20260709)

---

## 2026-07-08 — Calculator fixes: segmented buttons + accelerated repayments (follow-up 2)

(1) Segmented-control buttons (Weekly/Fortnightly/Monthly etc.) were rendering as unstyled browser buttons — the CSS targeted a `.seg__btn` class the markup didn't have. Selectors now also cover `.seg > button`, with hover and pressed states. (2) The repayments calculator now offers two fortnightly/weekly calculation methods: **Standard** (monthly amount split pro-rata — annual total unchanged, no savings) and **Accelerated** (half the monthly repayment per fortnight / quarter per week — 13 monthly repayments a year). Accelerated mode shows interest saved + payoff-sooner stats and a comparison line on the balance chart, with a call-out that not all lenders calculate it this way. Verified against reference figures ($650k @ 5.75%/30y: accelerated fortnightly $1,897, total interest $567,874, $147,686 saved vs monthly). `calculators.js` is now also version-tagged (`?v=20260708-2`) in all calculator pages, and `styles.css` bumped to the same version in `base.njk`.

**Files changed:** `src/assets/css/styles.css`, `src/assets/js/calculators.js`, `src/calculators/*.njk`, `src/_layouts/base.njk`

---

## 2026-07-08 — Cache-busting + fact find CTA (follow-up)

Two changes after the calculators launch. (1) `/assets/*` is served with a one-year immutable cache (netlify.toml), so returning visitors were getting the old `styles.css` and seeing unstyled calculators. `base.njk` now versions the stylesheet and script URLs (`?v=20260708`) — bump this whenever either file changes. (2) The homepage hero's "Read my story" text link is replaced with a "Get started in 2 minutes" button linking to the Middle fact find portal (umami event: `start-fact-find`).

**Files changed:** `src/_layouts/base.njk`, `src/index.njk`

---

## 2026-07-08 — Calculators section (v1)

New `/calculators/` section: hub page plus four interactive calculators, each with live charts (Chart.js via CDN, loaded only on calculator pages). Repayments (P&I / interest-only, weekly/fortnightly/monthly), borrowing power (2025–26 tax rates, HEM-style expense floor, 3.8%/mo credit card assessment, 3% APRA buffer, rate-sensitivity chart), extra repayments & offset (baseline vs boosted balance curves), and refinance savings (break-even and cumulative net position). Shared CTA + disclaimer include on every page.

**Files added:**

- `src/calculators/index.njk` — hub page with four cards
- `src/calculators/repayments.njk`, `borrowing-power.njk`, `extra-repayments.njk`, `refinance.njk`
- `src/assets/js/calculators.js` — shared calculation engine + Chart.js theme (vanilla JS)
- `src/_includes/calc-cta.njk` — shared "book a call" CTA + compliance disclaimer

**Files changed:**

- `src/assets/css/styles.css` — new section 8 (calculator layout, sliders, segmented controls, stats, hub cards)
- `src/_includes/nav.njk` — Calculators added to main nav (after Reviews)
- `src/_includes/footer.njk` — Calculators added to Tools list
- `src/llms.txt.njk` — Calculators section with URLs

Sitemap picks the new pages up automatically (generated from collections). Future candidates noted on the hub: stamp duty, first-home schemes, SMSF.

---

## 2026-05-03 — Phase 1: Foundation

Built the shared infrastructure that every page will hang off. No live-site changes; this is groundwork. New files only — nothing existing touched.

**Files added:**

- `public/assets/styles.css` (~20 KB) — Single source of truth for design tokens, typography, layout primitives, and shared components. CSS variables for the navy / steel / blue-pale palette, Fraunces + Plus Jakarta Sans typography with optical-size axis usage, fluid type scale via `clamp()`, button/card/badge/nav/footer/marquee components, reveal-on-scroll hooks, reduced-motion support, dark-mode hook (not enabled).
- `public/assets/scripts.js` (~5 KB) — Vanilla JS, no deps. Nav scroll state, mobile menu toggle (with Esc-to-close, click-outside, body-lock), marquee track auto-duplication, reveal-on-scroll via IntersectionObserver, smooth in-page anchors with sticky-nav offset, footer year auto-stamp.
- `public/assets/logo.svg` (~2 KB) — Standalone low-poly wombat. Uses `currentColor` so it inherits navy on light backgrounds and white on dark via CSS or inline styles. Reads cleanly down to ~24px.
- `public/assets/og-image.jpg` (~93 KB) — 1200×630 social preview. Deep-navy gradient with low-poly accents, brand wordmark, tagline ("Your mortgage shouldn't feel like your problem to solve"), trust strip, URL.
- `public/_components/header.html` — Sticky nav snippet. Brand mark, links, primary CTA, mobile-aware.
- `public/_components/footer.html` — Footer snippet. Brand block, link columns, ACL number (mandatory), auto-updating year.
- `public/_components/README.md` — How to use the snippets, the standard `<head>` block (incl. font URL), why we're not using a framework yet.

**Key decisions baked in:**

- Typography: Fraunces (display) + Plus Jakarta Sans (body) — the upgrade decision from 2026-05-03, supersedes the brand guide's DM Sans pairing.
- Variable fonts loaded with full axes (Fraunces opsz, wght, ital, SOFT) so the design tokens in `font-variation-settings` work.
- Paper background `#fdfcfa` rather than pure white — warmer, easier on the eye.
- Pill buttons; soft shadow stack tinted with brand navy rather than neutral grey.
- Reveal-on-scroll defaults are gentle (16px lift + fade, 600ms) and respect `prefers-reduced-motion`.

**What still hasn't been touched:** No page rebuilds. `index.html` and the rest of the live site are unchanged.

**Next:** Phase 2 — SEO/GEO/Social infrastructure (`sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, schema.org reusable head template).

**2026-05-03 — Phase 2 complete:**
- SEO/GEO/social infrastructure (sitemap, robots, llms.txt, llms-full.txt stub, head template, meta docs)

---
