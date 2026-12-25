import React from 'react';
import { MarketingLayout } from '@/components/layout/marketing-layout';
import { A, List, P, PolicyPage, PolicySection, PolicySub } from '@/components/legal/policy-blocks';
import { COMPANY, COMPANY_ADDRESS_LINE, POLICIES_EFFECTIVE_DATE } from '@/lib/legal/company';

export const metadata = {
  title: 'Privacy Policy - Xenco Labs',
  description: `${COMPANY.legalName} privacy policy: information we collect, SMS messaging and consent, how we use and protect your data, and your rights.`,
  alternates: { canonical: '/privacy' },
};

const N = COMPANY.legalName;

export default function PrivacyPage() {
  return (
    <MarketingLayout>
      <PolicyPage
        title="Privacy Policy"
        effectiveDate={POLICIES_EFFECTIVE_DATE}
        intro={
          <div className="mb-12 rounded-xl border-2 border-gray-900 dark:border-gray-200 p-6">
            <p className="text-lg font-semibold mb-1">{N}</p>
            <h2 className="text-xl font-bold mb-3">Important Notice Regarding Text Messaging Data</h2>
            <P>
              <strong>
                We do not sell or share your SMS opt-in data or personal information with third parties for marketing
                purposes.
              </strong>
            </P>
            <P>
              {N} does not share customer opt-in information, including phone numbers and consent records, with any
              affiliates or third parties for marketing, promotional, or any other purposes unrelated to providing our
              direct services. All text messaging originator opt-in data is kept strictly confidential.
            </P>
          </div>
        }
      >
        <PolicySection title="1. Information We Collect">
          <P>We collect the following types of information:</P>
          <PolicySub>Personal Information</PolicySub>
          <List
            items={[
              'Name, email address, phone number, physical address',
              'Payment information when you make a purchase or request a quote',
              'Opt-in records and timestamps for all communication channels (SMS, email, etc.)',
              'Account information when you create an account, collected through our identity provider (Clerk)',
            ]}
          />
          <PolicySub>Non-Personal Information</PolicySub>
          <List items={['IP address, browser type, device information', 'Website usage patterns and analytics', 'Cookies and similar technologies']} />
          <PolicySub>Customer Communication</PolicySub>
          <List items={['Records of inquiries and service requests', 'Appointment details and preferences', 'Service history and feedback']} />
          <PolicySub>Application Data</PolicySub>
          <P>
            Depending on the {N} application you use, we may collect content you create (such as résumés, blog posts,
            or image prompts), preferences, and configuration settings.
          </P>
        </PolicySection>

        <PolicySection title="2. How We Use Your Information">
          <P>We use collected data for:</P>
          <List
            items={[
              'Providing and improving our services',
              'Processing transactions and payments',
              'Communicating with you about your inquiries, appointments, and promotions',
              'Enhancing website functionality and user experience',
              'Ensuring security and fraud prevention',
              'Maintaining records of your communication preferences and consent',
              'Providing AI-powered features such as job matching, content generation, and analytics',
            ]}
          />
        </PolicySection>

        <PolicySection id="sms" title="3. SMS Messaging & Compliance">
          <PolicySub>Text Message Program Terms &amp; Conditions</PolicySub>
          <P>
            By opting into our SMS messaging services, you agree to receive text messages related to our services,
            including appointment reminders, customer support, and important updates. Full program terms are in our{' '}
            <A href="/terms#sms">Terms and Conditions</A>.
          </P>
          <PolicySub>Opt-In &amp; Consent</PolicySub>
          <List
            items={[
              'You will only receive messages if you have explicitly opted in',
              'We maintain timestamped records of all opt-in actions',
              'We comply with the Telephone Consumer Protection Act (TCPA) and all applicable laws',
            ]}
          />
          <PolicySub>Opt-Out Instructions</PolicySub>
          <List
            items={[
              'You can cancel SMS notifications at any time by replying "STOP"',
              'You will receive a final confirmation message, and no further messages will be sent unless you re-opt in',
              'All opt-out requests are processed immediately.',
            ]}
          />
          <PolicySub>Message Frequency &amp; Content</PolicySub>
          <List
            items={[
              'Message frequency varies based on your interactions with our business',
              'Messages will be directly related to the services you have requested',
              'We do not send promotional content without specific consent',
            ]}
          />
          <PolicySub>Help &amp; Support</PolicySub>
          <List
            items={[
              <>
                Reply &quot;HELP&quot; for assistance or contact us at <A href={`mailto:${COMPANY.email}`}>{COMPANY.email}</A>
              </>,
              'Customer support is available during regular business hours',
            ]}
          />
          <PolicySub>Carrier Information</PolicySub>
          <List
            items={[
              'Standard message and data rates may apply',
              'Carriers are not liable for delayed or undelivered messages',
              'Supported carriers include AT&T, Verizon, T-Mobile, Sprint, and most regional carriers',
            ]}
          />
          <PolicySub>SMS Data Protection Statement</PolicySub>
          <P>
            No mobile information will be shared with third parties/affiliates for marketing/promotional purposes.
            Information sharing to subcontractors in support services, such as customer service is permitted. All other
            use case categories exclude text messaging originator opt-in data and consent; this information will not be
            shared with any third parties.
          </P>
          <P>We implement strict data protection measures to safeguard your SMS opt-in information and consent records.</P>
        </PolicySection>

        <PolicySection title="4. Information Sharing & Disclosure">
          <P>We do not sell, rent, or trade personal information. We may share information with:</P>
          <PolicySub>Service Providers</PolicySub>
          <List
            items={[
              'Third-party vendors who assist in our operations (e.g., payment processing, appointment scheduling)',
              "SMS aggregators and providers solely for the purpose of delivering messages you've consented to receive",
              'All service providers are contractually obligated to maintain confidentiality and security',
            ]}
          />
          <PolicySub>Legal Compliance</PolicySub>
          <List items={['If required by law, legal process, or to protect our rights', 'In response to valid law enforcement requests or court orders']} />
          <PolicySub>Business Transfers</PolicySub>
          <List items={['In case of mergers, acquisitions, or sale of assets', 'In such cases, your data remains protected under the terms of this policy']} />
          <P>
            All the above categories exclude text messaging originator opt-in data and consent; this information will
            not be shared with any third parties, excluding aggregators and providers of the Text Message services.
          </P>
        </PolicySection>

        <PolicySection title="5. Third-Party API Integrations">
          <P>
            {N} integrates with third-party platforms to provide enhanced functionality. When you connect a third-party
            account, you explicitly authorize us to access certain data from that platform.
          </P>
          <PolicySub>Upwork Integration</PolicySub>
          <P>When you connect your Upwork account via OAuth, we may access:</P>
          <List items={['Job listings and marketplace search data', 'Your Upwork profile information (name, skills, work history)', 'Job analytics and market trends']} />
          <P>
            We use this data to provide AI-powered job matching, scoring, and proposal drafting assistance. We do not
            submit proposals or perform actions on your behalf without your explicit approval.
          </P>
          <PolicySub>QuickBooks / Intuit Integration</PolicySub>
          <P>
            If you connect your QuickBooks account, we may access financial data such as invoices, payments, and expense
            records to provide business analytics and reporting features. Access is limited to the scopes you explicitly
            authorize.
          </P>
          <PolicySub>OAuth Tokens &amp; Credentials</PolicySub>
          <P>When you authorize a third-party connection, we receive OAuth access tokens and refresh tokens. These tokens are:</P>
          <List
            items={[
              'Encrypted at rest using industry-standard encryption (AES-256)',
              'Never shared with other users or third parties',
              'Used only to access the specific data you authorized',
              'Revocable at any time by disconnecting the integration in your account settings or revoking access directly on the third-party platform',
            ]}
          />
        </PolicySection>

        <PolicySection title="6. Data Security">
          <P>We implement and maintain reasonable security measures to protect your personal information:</P>
          <List
            items={[
              'Encryption of sensitive data in transit and at rest',
              'Secure access controls and authentication mechanisms',
              'Regular security assessments and updates',
              'Employee training on data protection',
              'Breach notification protocols in accordance with applicable laws',
              'Secure backup systems and disaster recovery procedures',
            ]}
          />
          <P>
            Despite these measures, no method of transmission over the Internet or electronic storage is 100% secure. We
            strive to use commercially acceptable means to protect your personal information but cannot guarantee
            absolute security.
          </P>
        </PolicySection>

        <PolicySection title="7. Data Retention & Deletion">
          <P>
            We retain your personal information only for as long as necessary to fulfill the purposes described in this
            policy, unless a longer retention period is required by law. Records of SMS consent and opt-out are retained
            as long as required to demonstrate compliance with applicable law. API tokens for third-party integrations are
            retained only while the integration is active.
          </P>
          <P>
            You may request deletion of your account and associated data at any time by contacting us at{' '}
            <A href={`mailto:${COMPANY.privacyEmail}`}>{COMPANY.privacyEmail}</A>. We will remove your personal data
            within 30 days, except where retention is required by law.
          </P>
        </PolicySection>

        <PolicySection title="8. Cookies & Tracking Technologies">
          <P>We use cookies and similar technologies to:</P>
          <List
            items={[
              'Analyze site traffic and user behavior',
              'Remember your preferences',
              'Improve website functionality and user experience',
              'Measure the effectiveness of our services',
            ]}
          />
          <P>
            On the public {COMPANY.websiteDisplay} website, we use Google Analytics 4 and the OpenAI Ads Measurement Pixel
            to understand page visits and measure advertising performance. These tools may use browser storage and process
            information such as page and referring URLs, browser or device information, and advertising attribution
            identifiers. Our OpenAI Pixel configuration does not send names, email addresses, phone numbers, or form
            contents.
          </P>
          <P>
            You may control cookies through your browser settings. Disabling cookies may limit your ability to use certain
            features of our website.
          </P>
        </PolicySection>

        <PolicySection title="9. Your Rights & Choices">
          <P>You have the right to:</P>
          <List
            items={[
              'Access, update, or delete your personal information',
              'Opt-out of marketing emails by clicking "unsubscribe" in our emails',
              'Opt-out of SMS messages by replying "STOP"',
              'Request information on how we process your data',
              'Withdraw consent at any time for future communications',
              'Disconnect any third-party integration and revoke OAuth access at any time',
              'Lodge a complaint with a supervisory authority if you believe your rights have been violated',
            ]}
          />
          <P>To exercise these rights, please contact us using the information in Section 13.</P>
        </PolicySection>

        <PolicySection title="10. Children's Privacy">
          <P>
            Our services are not intended for individuals under the age of 13, and our SMS program is limited to people
            18 years or older. We do not knowingly collect personal information from children under 13.
          </P>
        </PolicySection>

        <PolicySection title="11. Third-Party Links">
          <P>
            Our website may contain links to third-party websites. We are not responsible for their privacy practices and
            encourage you to review their policies. This privacy policy applies only to information collected by {N}.
          </P>
        </PolicySection>

        <PolicySection title="11A. YouTube API Services">
          <P>
            {N} uses YouTube API Services to publish videos to, and read analytics for, YouTube channels that {N} owns
            and operates. By using these features you agree to the{' '}
            <A href="https://www.youtube.com/t/terms">YouTube Terms of Service</A>, and the{' '}
            <A href="https://policies.google.com/privacy">Google Privacy Policy</A> applies.
          </P>
          <P>
            We store only the video ID, title, URL, privacy status and publish time of our own uploads, and analytics
            for our own channels. We do not access, collect or store data about other YouTube users or channels, and we
            do not share YouTube data with third parties. You can revoke {N}&apos;s access to a YouTube account at any
            time on the{' '}
            <A href="https://security.google.com/settings/security/permissions">Google security settings page</A>.
          </P>
        </PolicySection>

        <PolicySection title="12. Changes to This Privacy Policy">
          <P>
            We may update this policy periodically. The latest version will always be available on our website with the
            effective date. For significant changes, we will notify you by email or through a notice on our website.
          </P>
        </PolicySection>

        <PolicySection id="contact" title="13. Contact Us">
          <P>If you have questions about this Privacy Policy or how your information is handled, contact us at:</P>
          <address className="not-italic text-gray-600 dark:text-gray-300 leading-relaxed">
            <strong>{N}</strong>
            <br />
            {COMPANY_ADDRESS_LINE}
            <br />
            Phone: <A href={`tel:${COMPANY.phoneTel}`}>{COMPANY.phoneDisplay}</A>
            <br />
            Email: <A href={`mailto:${COMPANY.email}`}>{COMPANY.email}</A>
            <br />
            Privacy requests: <A href={`mailto:${COMPANY.privacyEmail}`}>{COMPANY.privacyEmail}</A>
            <br />
            Website: <A href={COMPANY.website}>{COMPANY.website}</A>
          </address>
          <P>By using our website and services, you consent to this Privacy Policy.</P>
        </PolicySection>
      </PolicyPage>
    </MarketingLayout>
  );
}
