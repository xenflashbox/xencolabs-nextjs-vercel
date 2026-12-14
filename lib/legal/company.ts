/**
 * The legal identity of Xenco Labs as it must appear on every A2P-reviewed surface:
 * the Privacy Policy, the Terms and Conditions, the Contact page and the SMS consent
 * checkboxes. Carrier reviewers compare these against the IRS EIN record character for
 * character, so there is exactly one place they are defined.
 *
 * Source of truth:
 *   - Legal name: California Articles of Incorporation, file no. B20260021461
 *     ("Xenco Labs Inc." — no comma), and IRS Notice CP575A ("XENCO LABS INC").
 *   - Address: the mailing address on IRS Notice CP575A, EIN 41-3545374.
 *
 * Do not "correct" the name to "Xenco Labs, Inc." — that comma is not on the EIN record.
 */
export const COMPANY = {
  legalName: 'Xenco Labs Inc.',
  website: 'https://xencolabs.com',
  websiteDisplay: 'xencolabs.com',
  email: 'xen@xencolabs.com',
  privacyEmail: 'privacy@xencolabs.com',
  phoneDisplay: '(415) 338-9949',
  phoneTel: '+14153389949',
  address: {
    street: '4000 Pimlico Dr Ste 114-321',
    city: 'Pleasanton',
    region: 'CA',
    postalCode: '94588',
    country: 'US',
  },
  governingState: 'California',
  arbitrationVenue: 'Alameda County, California',
} as const;

export const COMPANY_ADDRESS_LINE = `${COMPANY.address.street}, ${COMPANY.address.city}, ${COMPANY.address.region} ${COMPANY.address.postalCode}`;

/** Effective date shown on the Privacy Policy and the Terms and Conditions. */
export const POLICIES_EFFECTIVE_DATE = 'December 14, 2026';
