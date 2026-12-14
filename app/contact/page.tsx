import React from 'react';
import type { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';
import { MarketingLayout } from '@/components/layout/marketing-layout';
import { COMPANY } from '@/lib/legal/company';
import { ContactForm } from './contact-form';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Contact ${COMPANY.legalName} about AI products, websites, the Local Service OS, or infrastructure advisory.`,
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <MarketingLayout>
      <section className="bg-[var(--brand-primary-50)] px-6 pt-32 pb-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr,1.3fr]">
          <div>
            <h1 className="text-5xl font-bold text-gray-900 md:text-6xl">Contact Us</h1>
            <p className="mt-4 text-lg text-gray-700">Tell us about your project and we&apos;ll reach out.</p>

            <div className="mt-10 space-y-5 text-gray-800">
              <p className="text-xl font-semibold">{COMPANY.legalName}</p>
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-primary)]" aria-hidden />
                <span>
                  {COMPANY.address.street}
                  <br />
                  {COMPANY.address.city}, {COMPANY.address.region} {COMPANY.address.postalCode}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[var(--brand-primary)]" aria-hidden />
                <a href={`tel:${COMPANY.phoneTel}`} className="underline-offset-2 hover:underline">{COMPANY.phoneDisplay}</a>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-[var(--brand-primary)]" aria-hidden />
                <a href={`mailto:${COMPANY.email}`} className="underline-offset-2 hover:underline">{COMPANY.email}</a>
              </p>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </MarketingLayout>
  );
}
