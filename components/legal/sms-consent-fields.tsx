'use client';

/**
 * The two A2P SMS consent checkboxes and the policy links that must sit directly beneath them.
 *
 * Rules a carrier reviewer checks, enforced here:
 *   - both boxes are OPTIONAL: never `required`, never pre-checked, no asterisk;
 *   - marketing and transactional consent are separate boxes;
 *   - clickable Privacy Policy and Terms links appear right under the boxes.
 *
 * The wording is passed in rather than hard-coded so a Local OS tenant can render its own
 * legal name; it must be the exact text registered with the campaign.
 */
export function SmsConsentFields({
  transactional,
  marketing,
  transactionalText,
  marketingText,
  onTransactionalChange,
  onMarketingChange,
  privacyHref = '/privacy',
  termsHref = '/terms',
}: {
  transactional: boolean;
  marketing: boolean;
  transactionalText: string;
  marketingText: string;
  onTransactionalChange: (v: boolean) => void;
  onMarketingChange: (v: boolean) => void;
  privacyHref?: string;
  termsHref?: string;
}) {
  return (
    <fieldset className="space-y-4">
      <legend className="sr-only">Text message consent (optional)</legend>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-gray-700">
        <input
          type="checkbox"
          name="smsTransactional"
          checked={transactional}
          onChange={(e) => onTransactionalChange(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 rounded border-gray-400 accent-[var(--brand-primary)]"
        />
        <span>{transactionalText}</span>
      </label>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-gray-700">
        <input
          type="checkbox"
          name="smsMarketing"
          checked={marketing}
          onChange={(e) => onMarketingChange(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 rounded border-gray-400 accent-[var(--brand-primary)]"
        />
        <span>{marketingText}</span>
      </label>
      <p className="text-sm">
        <a href={privacyHref} className="text-[var(--brand-primary)] underline underline-offset-2 hover:opacity-80">
          Privacy Policy
        </a>
        <span className="mx-2 text-gray-400" aria-hidden>
          |
        </span>
        <a href={termsHref} className="text-[var(--brand-primary)] underline underline-offset-2 hover:opacity-80">
          Terms and Conditions
        </a>
      </p>
    </fieldset>
  );
}
