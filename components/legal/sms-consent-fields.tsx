'use client';

/**
 * A2P SMS consent block, laid out to match Twilio's compliant web-form example:
 *
 *   - two SEPARATE, OPTIONAL, unchecked SMS boxes (transactional / marketing), each titled
 *     and carrying the exact registered disclosure wording;
 *   - clickable Privacy Policy and Terms links directly beneath them;
 *   - a SEPARATE checkbox agreeing to the Terms and Privacy Policy, which is never combined
 *     with either SMS box (Twilio note 2).
 *
 * The SMS boxes are never `required`. The Terms box may be required by the form, because
 * agreeing to the Terms is a condition of submitting, while consenting to SMS is not.
 * Wording is passed in so a Local OS tenant can render its own legal name.
 */
export function SmsConsentFields({
  transactional,
  marketing,
  termsAccepted,
  transactionalText,
  marketingText,
  onTransactionalChange,
  onMarketingChange,
  onTermsChange,
  privacyHref = '/privacy',
  termsHref = '/terms',
  termsLabel = 'Terms & Conditions',
}: {
  transactional: boolean;
  marketing: boolean;
  termsAccepted: boolean;
  transactionalText: string;
  marketingText: string;
  onTransactionalChange: (v: boolean) => void;
  onMarketingChange: (v: boolean) => void;
  onTermsChange: (v: boolean) => void;
  privacyHref?: string;
  termsHref?: string;
  termsLabel?: string;
}) {
  const card = 'flex items-start gap-3 rounded-lg border border-gray-300 p-4 text-sm leading-relaxed text-gray-700';
  const box = 'mt-1 h-4 w-4 shrink-0 rounded border-gray-400 accent-[var(--brand-primary)]';
  const link = 'text-[var(--brand-primary)] underline underline-offset-2 hover:opacity-80';
  return (
    <div className="space-y-4">
      <fieldset className="space-y-3">
        <legend className="mb-1 text-sm font-semibold text-gray-800">
          Text messages <span className="font-normal text-gray-500">(optional)</span>
        </legend>
        <label className={card}>
          <input type="checkbox" name="smsTransactional" checked={transactional} onChange={(e) => onTransactionalChange(e.target.checked)} className={box} />
          <span>
            <span className="mb-1 block font-semibold text-gray-900">Transactional Messages</span>
            {transactionalText}
          </span>
        </label>
        <label className={card}>
          <input type="checkbox" name="smsMarketing" checked={marketing} onChange={(e) => onMarketingChange(e.target.checked)} className={box} />
          <span>
            <span className="mb-1 block font-semibold text-gray-900">Marketing Messages</span>
            {marketingText}
          </span>
        </label>
        <p className="text-sm">
          <a href={privacyHref} className={link}>Privacy Policy</a>
          <span className="mx-2 text-gray-400" aria-hidden>|</span>
          <a href={termsHref} className={link}>{termsLabel}</a>
        </p>
      </fieldset>

      <label className="flex items-start gap-3 text-sm leading-relaxed text-gray-700">
        <input
          type="checkbox"
          name="termsAccepted"
          required
          checked={termsAccepted}
          onChange={(e) => onTermsChange(e.target.checked)}
          className={box}
        />
        <span>
          I have read and agree to the{' '}
          <a href={termsHref} className={link}>{termsLabel}</a> and{' '}
          <a href={privacyHref} className={link}>Privacy Policy</a>.
        </span>
      </label>
    </div>
  );
}

/** The disclosure block shown beneath the submit button. */
export function SmsDisclosureNotice({
  supportEmail,
  privacyHref = '/privacy',
  termsHref = '/terms',
  termsLabel = 'Terms & Conditions',
}: {
  supportEmail: string;
  privacyHref?: string;
  termsHref?: string;
  termsLabel?: string;
}) {
  const link = 'text-[var(--brand-primary)] underline underline-offset-2 hover:opacity-80';
  return (
    <div className="space-y-2 rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm leading-relaxed text-gray-700">
      <p>
        <strong>Msg &amp; data rates may apply.</strong> Message frequency varies by subscription type. You are not
        required to consent to text messages as a condition of purchase.
      </p>
      <p>
        Reply <strong>STOP</strong> to opt out of any or all messages at any time. Reply <strong>HELP</strong> for help
        or contact us at{' '}
        <a href={`mailto:${supportEmail}`} className={link}>{supportEmail}</a>.
      </p>
      <p>
        For more information, see our <a href={termsHref} className={link}>{termsLabel}</a> and{' '}
        <a href={privacyHref} className={link}>Privacy Policy</a>.
      </p>
    </div>
  );
}
