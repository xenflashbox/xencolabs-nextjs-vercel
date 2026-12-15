/**
 * HighLevel (GoHighLevel / LeadConnector) API v2 client for the xencolabs.com contact form.
 *
 * Auth: a Private Integration Token from the Xenco Labs SUB-ACCOUNT (not the agency), with the
 * `contacts.write` scope. Configured by two env vars synced from the Infisical vault
 * `xencolabs-fe-site` (/frontend):
 *   HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN   pit-…  (secret)
 *   HIGHLEVEL_LOCATION_ID                 the sub-account's Location ID
 *
 * Docs: https://marketplace.gohighlevel.com/docs/2021-07-28/ghl/contacts/upsert-contact.md
 */

const API_BASE = 'https://services.leadconnectorhq.com';
const API_VERSION = '2021-07-28';
const TIMEOUT_MS = 8000;

export const HIGHLEVEL_TAGS = {
  source: 'website contact form',
  smsTransactional: 'sms opt-in transactional',
  smsMarketing: 'sms opt-in marketing',
} as const;

export type HighLevelConfig = { token: string; locationId: string };

export function highLevelConfig(): HighLevelConfig | null {
  const token = process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN;
  const locationId = process.env.HIGHLEVEL_LOCATION_ID;
  if (!token || !locationId) return null;
  return { token, locationId };
}

async function call<T>(cfg: HighLevelConfig, path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      Version: API_VERSION,
      Accept: 'application/json',
      'Content-Type': 'application/json',
      // Cloudflare in front of the API rejects generic client signatures (error 1010).
      'User-Agent': 'xencolabs-contact-form/1.0 (+https://xencolabs.com)',
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: 'no-store',
  });
  const text = await res.text();
  if (!res.ok) {
    // HighLevel error bodies are JSON with a message; never include request headers (token) in errors.
    throw new Error(`HighLevel ${path} ${res.status}: ${text.slice(0, 300)}`);
  }
  return (text ? JSON.parse(text) : {}) as T;
}

export type ContactSubmission = {
  firstName: string;
  lastName: string;
  email: string;
  phoneE164: string;
  message: string;
  smsTransactional: boolean;
  smsMarketing: boolean;
  consentVersion: string;
  recordId: string;
};

/**
 * Create or update the contact (matched per the location's "Allow Duplicate Contact" rules),
 * tagged with the consents given, and attach the visitor's message as a note.
 * Returns the HighLevel contact id.
 */
export async function syncContactToHighLevel(cfg: HighLevelConfig, s: ContactSubmission): Promise<string> {
  const tags: string[] = [HIGHLEVEL_TAGS.source];
  if (s.smsTransactional) tags.push(HIGHLEVEL_TAGS.smsTransactional);
  if (s.smsMarketing) tags.push(HIGHLEVEL_TAGS.smsMarketing);

  const upsert = await call<{ contact?: { id?: string } }>(cfg, '/contacts/upsert', {
    locationId: cfg.locationId,
    firstName: s.firstName,
    lastName: s.lastName,
    email: s.email,
    phone: s.phoneE164,
    source: 'xencolabs.com contact form',
    tags,
  });
  const contactId = upsert.contact?.id;
  if (!contactId) throw new Error('HighLevel upsert returned no contact id');

  const consentLine = [
    `Transactional SMS: ${s.smsTransactional ? 'opted in' : 'not opted in'}`,
    `Marketing SMS: ${s.smsMarketing ? 'opted in' : 'not opted in'}`,
    `Consent version ${s.consentVersion}`,
    `Consent record ${s.recordId}`,
  ].join(' · ');
  const body = s.message ? `${s.message}\n\n— ${consentLine}` : `Website contact form submission.\n\n— ${consentLine}`;
  await call(cfg, `/contacts/${encodeURIComponent(contactId)}/notes`, { body });

  return contactId;
}
