// Single source of truth for contact details and licensing facts.
// Every page reads from here so a number never drifts out of sync again.

export const company = {
  legalName: "Generation Mortgage, LLC",
  nmls: "21779",
  phone: "860-812-0252",
  phoneHref: "tel:+18608120252",
  email: "jerry@generationmtg.com",
  emailHref: "mailto:jerry@generationmtg.com",
  street: "105 East Center Street",
  cityStateZip: "Manchester, CT 06040",
  address: "105 East Center Street, Manchester, CT 06040",
  // Online 1003 application: exactly the URL the client supplied.
  // Switch to https:// only after the client confirms the HTTPS address.
  applyUrl: "http://21779.my1003app.com/",
  nmlsConsumerAccessUrl:
    "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/COMPANY/21779",
  nyDfsRegistration: "208792",
  // NEEDS CLIENT CONFIRMATION: Florida OFR mortgage broker license number
  // (format MBR####). Not found in project files or a reachable official
  // record. Leave empty until verified; the footer omits the number (no
  // placeholder) while empty. Do NOT guess.
  flLicense: "",
  // NEEDS CLIENT CONFIRMATION: the previous site listed MA as
  // "1st Generation Mortgage, LLC – MB21779". Confirm which legal entity holds
  // the Massachusetts license before changing the name or number.
  maLicense: "MB21779",
  foundedYear: 2005,
} as const;

// States where the company is licensed / registered.
export const licensedStates = [
  "Connecticut",
  "Massachusetts",
  "Florida",
  "New York",
] as const;

// States whose residents may use the online forms / application.
// New York is carved out until the DFS Website Authorization is approved
// (Review Section 2, Option A). Flip NY_SITE_AUTHORIZED to true once approved.
export const NY_SITE_AUTHORIZED = false;

export const onlineStates = [
  { code: "CT", name: "Connecticut" },
  { code: "MA", name: "Massachusetts" },
  { code: "FL", name: "Florida" },
  { code: "NY", name: "New York" },
] as const;

export const yearsSinceFounding = () =>
  new Date().getFullYear() - company.foundedYear;

export const RATE_DISCLAIMER =
  "Rates and payments shown are examples only, are not an offer of credit, and may change or not be available at commitment or closing. All loans subject to credit approval.";

// Marketing claims that need client confirmation before they are shown.
// Each is hidden on public pages while false. Set to true only after the
// client supplies approved supporting language.
export const approvedClaims = {
  // "Jumbo loans up to $15M" and the "$1M – $15M" relocation range
  jumboUpTo15M: false,
  // "Broker compensation capped at $10,000"
  compensationCap10k: false,
  // "Built-in Reward Program" slide
  rewardProgram: false,
  // About page timing claims: "Pre-Approved <4 hours", "CTC <18 Days",
  // "Close <21 Days (on Conforming Loans)"
  processTimelines: false,
  // About page "Since 1992" / "originating mortgages since 1992". Conflicts
  // with the founder's bio on generationmtg.com/our-team (one year as a loan
  // officer before founding the company in 2005).
  founderSince1992: false,
} as const;
