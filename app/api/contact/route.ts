import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { neon } from '@neondatabase/serverless';
import nodemailer from 'nodemailer';
import { MIN_SUBMIT_MS, normalizeEmail, verifyFormToken, verifyTurnstile } from '@/lib/form-hardening';
import { CONSENT_VERSION, MARKETING_SMS_CONSENT, TRANSACTIONAL_SMS_CONSENT } from '@/lib/legal/sms-consent';
import { COMPANY } from '@/lib/legal/company';
import { toE164US } from '@/lib/legal/phone';
import { highLevelConfig, syncContactToHighLevel } from '@/lib/integrations/highlevel';

/**
 * Contact form + SMS consent record (A2P 10DLC).
 *
 * The database row IS the consent record, so the submission only succeeds once it is
 * written: a notification email alone is not proof of opt-in. Both SMS boxes are optional
 * and arrive as plain booleans; the disclosure text stored with each row comes from the
 * server-side constants (never from the client), so the record shows exactly what the
 * page displayed for CONSENT_VERSION.
 */

export const dynamic = 'force-dynamic';

const schema = z.object({
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(7).max(40),
  message: z.string().trim().max(2000).optional().default(''),
  smsTransactional: z.boolean(),
  smsMarketing: z.boolean(),
  termsAccepted: z.literal(true),
  pageUrl: z.string().max(500).optional(),
});

function clientIp(request: NextRequest): string | null {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || null;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

async function notify(row: {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  smsTransactional: boolean;
  smsMarketing: boolean;
}) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) throw new Error('SMTP not configured');
  const port = parseInt(process.env.SMTP_PORT || '465', 10);
  const transporter = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });
  const yesNo = (b: boolean) => (b ? 'YES' : 'no');
  const lines = [
    `Name: ${row.firstName} ${row.lastName}`,
    `Email: ${row.email}`,
    `Phone: ${row.phone}`,
    `SMS transactional consent: ${yesNo(row.smsTransactional)}`,
    `SMS marketing consent: ${yesNo(row.smsMarketing)}`,
    `Consent version: ${CONSENT_VERSION}`,
    `Record id: ${row.id}`,
    '',
    row.message || '(no message)',
  ];
  await transporter.sendMail({
    from: `"Xenco Labs Contact" <${process.env.SMTP_FROM || user}>`,
    to: process.env.CONTACT_EMAIL || COMPANY.email,
    replyTo: row.email,
    subject: `New contact: ${row.firstName} ${row.lastName}`,
    text: lines.join('\n'),
    html: `<pre style="font-family:ui-monospace,monospace;font-size:13px">${escapeHtml(lines.join('\n'))}</pre>`,
  });
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Please complete first name, last name, a valid email and a phone number, and agree to the Terms & Conditions and Privacy Policy.' },
      { status: 400 }
    );
  }
  const data = parsed.data;

  const phoneE164 = toE164US(data.phone);
  if (!phoneE164) {
    return NextResponse.json({ error: 'Please enter a valid 10-digit U.S. phone number.' }, { status: 400 });
  }

  if (process.env.FORM_TOKEN_SECRET) {
    const age = verifyFormToken(body.formToken);
    if (age === null || age < MIN_SUBMIT_MS) {
      return NextResponse.json(
        { error: 'Could not verify your submission. Please reload the page and try again.' },
        { status: 400 }
      );
    }
  } else {
    console.warn('[contact] FORM_TOKEN_SECRET unset — timing layer inactive');
  }

  const ip = clientIp(request);
  const turnstile = await verifyTurnstile(body.turnstileToken, ip);
  if (turnstile.configured && !turnstile.success) {
    return NextResponse.json({ error: 'Verification failed. Please try again.' }, { status: 400 });
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.error('[contact] DATABASE_URL is not set — cannot record the submission');
    return NextResponse.json(
      { error: `We could not record your request. Please email ${COMPANY.email}.` },
      { status: 500 }
    );
  }

  const origin = request.headers.get('origin') || COMPANY.website;
  const pageUrl = data.pageUrl && data.pageUrl.startsWith('/') ? `${origin}${data.pageUrl}` : `${COMPANY.website}/contact`;
  const formVerified = Boolean(process.env.FORM_TOKEN_SECRET) && turnstile.configured;

  let id: string;
  try {
    const sql = neon(databaseUrl);
    const rows = (await sql`
      INSERT INTO public.xl_contact_submissions (
        first_name, last_name, email, email_normalized, phone_e164, phone_as_entered, message,
        sms_transactional_consent, sms_marketing_consent, terms_accepted, consent_version,
        transactional_consent_text, marketing_consent_text,
        page_url, ip_address, user_agent, form_verified
      ) VALUES (
        ${data.firstName}, ${data.lastName}, ${data.email}, ${normalizeEmail(data.email)}, ${phoneE164}, ${data.phone},
        ${data.message || null},
        ${data.smsTransactional}, ${data.smsMarketing}, ${data.termsAccepted}, ${CONSENT_VERSION},
        ${TRANSACTIONAL_SMS_CONSENT}, ${MARKETING_SMS_CONSENT},
        ${pageUrl}, ${ip}, ${request.headers.get('user-agent')}, ${formVerified}
      )
      RETURNING id
    `) as { id: string }[];
    id = rows[0].id;
  } catch (err) {
    console.error('[contact] database insert failed:', err);
    return NextResponse.json(
      { error: `We could not record your request. Please email ${COMPANY.email}.` },
      { status: 500 }
    );
  }

  // Sync to HighLevel. The consent record above is the system of record; the CRM copy is
  // recorded on that row (contact id or error) so a failed sync is visible and retryable.
  const sql = neon(databaseUrl);
  const ghl = highLevelConfig();
  if (!ghl) {
    console.warn(`[contact] HighLevel not configured — record ${id} not synced`);
    await sql`UPDATE public.xl_contact_submissions SET ghl_sync_error = 'not_configured' WHERE id = ${id}`.catch(() => {});
  } else {
    try {
      const contactId = await syncContactToHighLevel(ghl, {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phoneE164,
        message: data.message,
        smsTransactional: data.smsTransactional,
        smsMarketing: data.smsMarketing,
        consentVersion: CONSENT_VERSION,
        recordId: id,
      });
      await sql`UPDATE public.xl_contact_submissions SET ghl_contact_id = ${contactId}, ghl_synced_at = NOW(), ghl_sync_error = NULL WHERE id = ${id}`;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`[contact] HighLevel sync failed for ${id}:`, msg);
      await sql`UPDATE public.xl_contact_submissions SET ghl_sync_error = ${msg.slice(0, 500)} WHERE id = ${id}`.catch(() => {});
    }
  }

  try {
    await notify({ id, ...data, phone: phoneE164 });
  } catch (err) {
    // The record is saved; the notification is best-effort and its failure is logged.
    console.error(`[contact] notification email failed for ${id}:`, err);
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
