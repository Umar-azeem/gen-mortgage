# Changes: Website Compliance & Content Review (Oct 15, 2026)

## Section 1: Fix before anything else
- **Contact:** phone 860-812-0252 and jerry@generationmtg.com are now in the header (desktop + mobile) and footer. The home page has a new lead form at `#contact` (name, phone, email, property state, "what are you looking to do?"), so "Get a personalized quote" now has a target.
- **Apply Now:** every Apply button goes to the new `/apply` page. The page asks for the property state, then links to https://21779.my1003app.com. New York visitors see the carve-out notice and are not given the link.
- **NMLS:** #282449 is gone. Company NMLS #21779 is used everywhere and links to NMLS Consumer Access.
- **Disclosures:** the Section 9 footer block is on every page: CT, MA, FL and NY license lines, the NY carve-out, Equal Housing Opportunity, the NMLS Consumer Access link, the Privacy Policy link, and the rate disclaimer. "Licensed in 7 states" and "serving clients nationwide" are removed, and the four states are listed.
- **New York:** Option A (carve-out) is applied. The contact form and the Apply page both block NY and route those visitors to the phone line. Once DFS approves the site, set `NY_SITE_AUTHORIZED = true` in `lib/company.ts`.
- **Links:** Apply, Contact Us, Refinance and Meet the Team now point to the right pages. The old `/Refinance` route was actually the privacy policy, mislabeled by a find-and-replace. It now lives at `/privacy-policy`, and `/Refinance` redirects to `/loan-programs/refinance`. The blog "Read More" links are removed along with the stale posts.

## Section 3: Claims
- "We beat any local bank's LE" is now "Ask us to compete with any local bank's Loan Estimate."
- The 120 bps, 87.5 bps, $600, $500 and $200 offers are removed (expired 6/30/2026).
- Compensation now appears once: "Broker compensation capped at $10,000."
- "The Mamdani Special" is now "NY-to-Florida Relocation Jumbo," with the same terms and neutral wording.
- Calculator: the rate field is labeled "Sample rate, not an offer," with the "may change at commitment or closing" language added.
- Removed: 4.9/5 rating, 1,000+ families, "11 loans in a lifetime," "99% loan types," "<21 days to close," "guaranteed speed," "faster, cheaper."

## Section 4: Stale or unfinished content
- The blog (2018–19 posts) is hidden. The copyright year is automatic. Expired promotions are removed.
- Timeline: the company was founded in 2005, and the years count is calculated from that. "Since 1992" is now presented as the founder's experience. "34+ years" and "17 years incorporated" are removed.
- The "Common Questions" cards now have answers.
- The stray quotation-mark badge is removed. The hero alt text is fixed. The house door gradient was missing and is now defined.
- "Almost 40 lenders" now appears once, in the hero. The Loan Programs menu shows all programs, including ARM.
- Template leftovers are removed: "Northstar Studio" titles, the fake "Trusted by teams at" logos, a fabricated "Cornerstone client" testimonial, and the web-design `/services` pages (they now redirect to `/loan-programs`).

## Final compliance pass (Dec 15)
Tested on a production build in a real browser, desktop (1366 px) and mobile (375 px): 62 of 64 checks pass. The 2 that fail are the Apply click, which the test sandbox's network blocks; the click requests exactly `http://21779.my1003app.com/`.

- **Florida license (`lib/company.ts`, `components/Footer.tsx`):** the `MBR______` placeholder is removed. `flLicense` is now empty, and the footer prints the Florida line without a number until the verified MBR number is entered. No number was guessed.
- **Massachusetts (`lib/company.ts`):** unchanged on purpose. A code comment flags the "1st Generation Mortgage, LLC" vs "Generation Mortgage, LLC" question.
- **New York:** tested on `/apply`, `/contact` and the home form, desktop and mobile. Choosing New York shows the DFS notice and removes the Apply link and the Send button; pressing Enter does not submit either. CT, MA and FL work normally. The NY-to-Florida offer is kept but flagged.
- **Apply URL (`lib/company.ts`):** now exactly `http://21779.my1003app.com/`. Every Apply button goes through `/apply` first. The state is not passed to the application; there is no documented way to do that.
- **FAQ:** all 6 questions open their answers, one at a time. No change needed.
- **Terms of Use (`app/privacy-policy/page.tsx`):** the Privacy Policy pointed to a Terms of Use page that doesn't exist. That reference was removed, and "Submit" now matches the real button, "Send my request". No Terms text was written.
- **GLBA:** not present. Needs approved text from the client or the lender.
- **`#contact`:** exactly one id, with no duplicate ids. It scrolls to the form from the home page and from other pages.
- **Footer (`components/Footer.tsx`):** now lists all 9 programs instead of 6.
- **Broken links (`app/about/page.tsx`, `app/components/LoanPrograms.tsx`):** the program cards linked to FRM, Home Equity and Reverse Mortgage pages that don't exist. The grids now show the 9 real programs.
- **Contact hero (`app/contact/page.tsx`):** the dead Unsplash image is replaced with `/img/home.jpg`.
- **Claims (`lib/company.ts` → `approvedClaims`):** these are hidden until approved; set each switch to `true` to restore it:
  - Jumbo "up to $15M" and the "$1M – $15M" range.
  - The $10,000 compensation cap.
  - The Reward Program slide.
  - About's "<4 hours / <18 Days / <21 Days" timings.
  - The unsourced "99% of loan types" line was removed.
- **SEO:** added `app/robots.ts`, `app/sitemap.ts` (15 URLs), canonical URLs and Open Graph tags on every page (`pageMeta` in `lib/site.ts`), and `app/contact/layout.tsx` and `app/apply/layout.tsx`. Set `NEXT_PUBLIC_SITE_URL` at go-live.

## Still needed from the client
1. Florida OFR license number: set `flLicense` in `lib/company.ts`.
2. Confirm the legal name on the MA license (`MB21779`).
3. Confirm the founder's dates (originating since 1992) and whether "Broker NMLS #346403" meant anything. It was replaced with Gerald's individual NMLS #109955 from the review.
4. Expand the privacy policy with a GLBA privacy notice, and have counsel review it.
5. The relocation-jumbo offer was marked "Valid through Q2 2026." Confirm it is still offered.
6. Have compliance counsel confirm the state items before publishing.

## Client-data isolation audit (Dec 22)
Checked against generationmtg.com (About, Team, Contact, FAQs, Products).

- **Images removed:** another professional's award badge, four headshots (plus one duplicate) that do not match the company's published team photos, and the v0 template icons. No visible page used them.
- **Images edited:** an unrelated name was cleared from the badge in `ani.png`; hidden author data was stripped from `mb.png` (picture unchanged).
- **About page:** the "since 1992" claim is hidden behind `approvedClaims.founderSince1992` because it conflicts with the founder's published bio.
- **Team data (`app/about/page.tsx`):** headshot paths are blank until approved photos are supplied. The team section is still commented out.
- **Dead code removed:** `app/services`, `app/Refinance`, `Capabilities.tsx`, the leftover testimonial helper and the unused `services` list. The redirects in `next.config.mjs` still work.
- **README:** another project's name was removed.
- Dustin Mack (joined 2010) is confirmed by the company's own site and stays.
