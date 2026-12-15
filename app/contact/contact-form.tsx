'use client';

import { useEffect, useRef, useState } from 'react';
import { SmsConsentFields, SmsDisclosureNotice } from '@/components/legal/sms-consent-fields';
import { MARKETING_SMS_CONSENT, TRANSACTIONAL_SMS_CONSENT } from '@/lib/legal/sms-consent';
import { COMPANY } from '@/lib/legal/company';

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

type TurnstileApi = {
  render: (el: HTMLElement, opts: { sitekey: string; callback: (t: string) => void; 'expired-callback'?: () => void; 'error-callback'?: () => void; theme?: 'auto' | 'light' | 'dark' }) => string;
  reset: (id?: string) => void;
};

const field =
  'h-12 w-full rounded-lg border border-gray-300 bg-gray-50 px-4 text-base text-gray-900 focus:border-[var(--brand-primary)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary-100)]';
const label = 'mb-1.5 block text-sm font-semibold text-gray-800';

export function ContactForm() {
  const [v, setV] = useState({ firstName: '', lastName: '', email: '', phone: '', message: '' });
  const [smsTransactional, setSmsTransactional] = useState(false);
  const [smsMarketing, setSmsMarketing] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');
  const formToken = useRef('');
  const turnstileToken = useRef('');
  const turnstileEl = useRef<HTMLDivElement>(null);
  const turnstileRendered = useRef(false);
  const turnstileWidgetId = useRef<string | null>(null);
  // Submit stays disabled until Cloudflare issues a token; the server rejects submissions without one.
  const [verified, setVerified] = useState(!TURNSTILE_SITE_KEY);

  useEffect(() => {
    let active = true;
    fetch('/api/form-token', { cache: 'no-store' })
      .then((r) => (r.ok && r.status !== 204 ? r.json() : null))
      .then((d) => {
        if (active && d?.token) formToken.current = d.token;
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;
    const w = window as unknown as { turnstile?: TurnstileApi };
    const render = () => {
      if (turnstileRendered.current || !w.turnstile || !turnstileEl.current) return;
      turnstileRendered.current = true;
      turnstileWidgetId.current = w.turnstile.render(turnstileEl.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'light',
        callback: (t) => {
          turnstileToken.current = t;
          setVerified(true);
        },
        'expired-callback': () => {
          turnstileToken.current = '';
          setVerified(false);
        },
        'error-callback': () => {
          turnstileToken.current = '';
          setVerified(false);
        },
      });
    };
    if (w.turnstile) return render();
    let script = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SRC}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = TURNSTILE_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener('load', render);
    return () => script?.removeEventListener('load', render);
  }, []);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setV((s) => ({ ...s, [k]: e.target.value }));

  /** A Turnstile token is single-use: after any failed attempt, get a fresh one. */
  function resetTurnstile() {
    const w = window as unknown as { turnstile?: TurnstileApi };
    if (!TURNSTILE_SITE_KEY || !w.turnstile || !turnstileWidgetId.current) return;
    turnstileToken.current = '';
    setVerified(false);
    w.turnstile.reset(turnstileWidgetId.current);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!termsAccepted) {
      setError('Please agree to the Terms & Conditions and Privacy Policy to submit.');
      setStatus('error');
      return;
    }
    if (!verified) {
      setError('Please complete the verification check above the Submit button.');
      setStatus('error');
      return;
    }
    setStatus('submitting');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...v,
          smsTransactional,
          smsMarketing,
          termsAccepted,
          pageUrl: window.location.pathname,
          formToken: formToken.current,
          turnstileToken: turnstileToken.current,
        }),
      });
      if (res.ok) {
        setStatus('done');
        return;
      }
      const d = await res.json().catch(() => null);
      setError(d?.error || `Something went wrong. Please email ${COMPANY.email}.`);
      setStatus('error');
      resetTurnstile();
    } catch {
      setError(`Something went wrong. Please email ${COMPANY.email}.`);
      setStatus('error');
      resetTurnstile();
    }
  }

  if (status === 'done') {
    const optedIn = smsTransactional || smsMarketing;
    const digits = v.phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
    const phoneShown = digits.length === 10 ? `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}` : v.phone;
    return (
      <div role="status" className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900">Thank you, {v.firstName}. We received your message.</h2>
        <p className="mt-3 text-gray-700 leading-relaxed">
          A member of the {COMPANY.legalName} team will follow up shortly at {v.email}
          {optedIn ? ` or by text at ${phoneShown}` : ''}.
        </p>
        {optedIn ? (
          <p className="mt-3 text-sm text-gray-600 leading-relaxed">
            You opted in to {smsTransactional && smsMarketing ? 'transactional and marketing' : smsTransactional ? 'transactional' : 'marketing'} text
            messages from {COMPANY.legalName} Message frequency may vary. Message and data rates may apply. Reply HELP
            for help or STOP to opt out at any time.
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-first" className={label}>First Name</label>
          <input id="c-first" name="firstName" autoComplete="given-name" required value={v.firstName} onChange={set('firstName')} className={field} />
        </div>
        <div>
          <label htmlFor="c-last" className={label}>Last Name</label>
          <input id="c-last" name="lastName" autoComplete="family-name" required value={v.lastName} onChange={set('lastName')} className={field} />
        </div>
        <div>
          <label htmlFor="c-email" className={label}>Email</label>
          <input id="c-email" name="email" type="email" autoComplete="email" required value={v.email} onChange={set('email')} className={field} />
        </div>
        <div>
          <label htmlFor="c-phone" className={label}>Mobile Phone Number</label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-base text-gray-500" aria-hidden>+1</span>
            <input id="c-phone" name="phone" type="tel" autoComplete="tel-national" inputMode="tel" required placeholder="(555) 555-0123" value={v.phone} onChange={set('phone')} className={`${field} pl-11`} />
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="c-message" className={label}>How can we help? <span className="font-normal text-gray-500">(optional)</span></label>
          <textarea id="c-message" name="message" rows={4} maxLength={2000} value={v.message} onChange={set('message')} className={`${field} h-auto py-3`} />
        </div>
      </div>

      <SmsConsentFields
        transactional={smsTransactional}
        marketing={smsMarketing}
        transactionalText={TRANSACTIONAL_SMS_CONSENT}
        marketingText={MARKETING_SMS_CONSENT}
        onTransactionalChange={setSmsTransactional}
        onMarketingChange={setSmsMarketing}
        termsAccepted={termsAccepted}
        onTermsChange={setTermsAccepted}
      />

      {TURNSTILE_SITE_KEY ? <div ref={turnstileEl} /> : null}

      {status === 'error' ? (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</p>
      ) : null}

      <button
        type="submit"
        disabled={status === 'submitting' || !verified}
        className="h-12 w-full rounded-lg bg-[var(--brand-primary)] text-base font-semibold text-white transition hover:bg-[var(--brand-primary-dark)] disabled:opacity-60"
      >
        {status === 'submitting' ? 'Sending…' : verified ? 'Yes, Contact Me' : 'Complete the check above to submit'}
      </button>

      <SmsDisclosureNotice supportEmail={COMPANY.email} />
    </form>
  );
}
