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

## Still needed from the client
1. Florida OFR license number: replace `MBR______` in `lib/company.ts`.
2. Confirm the legal name on the MA license (`MB21779`).
3. Confirm the founder's dates (originating since 1992) and whether "Broker NMLS #346403" meant anything. It was replaced with Gerald's individual NMLS #109955 from the review.
4. Expand the privacy policy with a GLBA privacy notice, and have counsel review it.
5. The relocation-jumbo offer was marked "Valid through Q2 2026." Confirm it is still offered.
6. Have compliance counsel confirm the state items before publishing.
