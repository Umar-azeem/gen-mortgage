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
  // Online 1003 application (same link the current generationmtg.com uses)
  applyUrl: "https://21779.my1003app.com",
  nmlsConsumerAccessUrl:
    "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/COMPANY/21779",
  nyDfsRegistration: "208792",
  // TODO(client): fill in the Florida OFR license number (format MBR####).
  flLicense: "MBR______",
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
