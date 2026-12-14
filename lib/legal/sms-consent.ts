import { COMPANY } from './company';

/**
 * SMS consent disclosures for A2P 10DLC.
 *
 * The wording is copied word for word from the A2P "Check Box Consent" template and must not
 * be paraphrased: the same text is pasted into the campaign registration, and a reviewer
 * compares the two. Both boxes are OPTIONAL — a form that requires either one fails review.
 *
 * CONSENT_VERSION is stored with every consent record. Bump it whenever any text below
 * changes, so each stored opt-in can be matched to the exact words the person agreed to.
 */
export const CONSENT_VERSION = '2026-12-14.1';

export const TRANSACTIONAL_SMS_CONSENT = `By checking this box, I consent to receive transactional and service-related SMS messages from ${COMPANY.legalName} including appointment reminders and confirmation, account notifications, customer support SMS and information related to services I have requested. Message frequency may vary. Message and data rates may apply. Reply HELP for help or STOP to opt out at any time.`;

export const MARKETING_SMS_CONSENT = `By checking this box, I consent to receive marketing and promotional SMS messages from ${COMPANY.legalName} including special offers, discounts, announcements, and updates. Message frequency may vary. Message and data rates may apply. Reply HELP for help or STOP to opt out at any time.`;
