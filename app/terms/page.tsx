import React from 'react';
import { MarketingLayout } from '@/components/layout/marketing-layout';
import { A, List, P, PolicyPage, PolicySection, PolicySub } from '@/components/legal/policy-blocks';
import { COMPANY, COMPANY_ADDRESS_LINE, POLICIES_EFFECTIVE_DATE } from '@/lib/legal/company';

export const metadata = {
  title: 'Terms & Conditions - Xenco Labs',
  description: `${COMPANY.legalName} terms and conditions, including SMS messaging program terms, use of our website and services, and third-party integrations.`,
  alternates: { canonical: '/terms' },
};

const N = COMPANY.legalName;
const SITE = COMPANY.website;

export default function TermsPage() {
  return (
    <MarketingLayout>
      <PolicyPage
        title="Terms & Conditions"
        effectiveDate={POLICIES_EFFECTIVE_DATE}
        intro={<p className="text-lg font-semibold text-center mb-12">{N}</p>}
      >
        <PolicySection id="sms" title="SMS Terms">
          <P>
            <strong>1. Program Description:</strong> This messaging program sends transactional and service-related
            messages to customers who have contacted {N} through our website at <A href={SITE}>{SITE}</A>, including the
            contact form at <A href={`${SITE}/contact`}>{`${SITE}/contact`}</A>, or via our scheduling forms, and have
            explicitly opted in to receive SMS notifications. Opt-in is collected via web forms with a dedicated,
            optional checkbox for SMS consent. Messages include appointment and walkthrough scheduling confirmations,
            appointment reminders, rescheduling updates, account notifications, customer support communications, and
            information related to services you have requested. Customers who separately check the marketing consent
            box also receive marketing and promotional messages, including special offers, discounts, announcements,
            and updates. Consent to receive messages is not a condition of purchase.
          </P>
          <P>
            <strong>2. Cancellation Instructions:</strong> You can cancel the SMS service at any time. Simply text
            &quot;STOP&quot; to the same number that sent you messages. Upon sending &quot;STOP,&quot; we will confirm
            your unsubscribe status via SMS. Following this confirmation, you will no longer receive SMS messages from
            us. To rejoin, sign up as you did initially, and we will resume sending SMS messages to you.
          </P>
          <P>
            <strong>3. Support Information:</strong> If you experience issues with the messaging program, reply with the
            keyword &quot;HELP&quot; for more assistance, or reach out directly to{' '}
            <A href={`mailto:${COMPANY.email}`}>{COMPANY.email}</A> or call{' '}
            <A href={`tel:${COMPANY.phoneTel}`}>{COMPANY.phoneDisplay}</A> during business hours.
          </P>
          <P>
            <strong>4. Carrier Liability:</strong> Carriers are not liable for delayed or undelivered messages.
          </P>
          <P>
            <strong>5. Message &amp; Data Rates:</strong> Message and data rates may apply for messages sent to you from
            us and to us from you. Message frequency varies based on your service usage and appointment schedule. For
            questions about your text plan or data plan, contact your wireless provider.
          </P>
          <P>
            <strong>6. Supported Carriers:</strong> Our SMS program works with all major U.S. wireless carriers,
            including AT&amp;T, T-Mobile, Verizon, Sprint, and most regional carriers.
          </P>
          <P>
            <strong>7. Age Restriction:</strong> You must be 18 years or older to participate in our SMS program.
          </P>
          <P>
            <strong>8. Privacy Policy:</strong> For privacy-related inquiries, please refer to our Privacy Policy at{' '}
            <A href={`${SITE}/privacy`}>{`${SITE}/privacy`}</A>.
          </P>
          <P>
            We comply with all applicable laws and regulations, including the Telephone Consumer Protection Act (TCPA)
            and CTIA guidelines, regarding the use of SMS communications.
          </P>
        </PolicySection>

        <PolicySection title="General Terms">
          <P>
            This website <A href={SITE}>{SITE}</A> (the &quot;Site&quot;) is owned and operated by {N}. By using the
            Site, you agree to be bound by these Terms and Conditions and to use the Site in accordance with these Terms
            and Conditions, our <A href="/privacy">Privacy Policy</A>, and any additional terms and conditions that may
            apply to specific sections of the Site or to products and services available through the Site or from {N}.
          </P>
          <P>
            Accessing the Site, in any manner, whether automated or otherwise, constitutes use of the Site and your
            agreement to be bound by these Terms and Conditions.
          </P>
          <P>
            We reserve the right to change these Terms and Conditions or to impose new conditions on the use of the Site
            from time to time, in which case we will post the revised Terms and Conditions on this website. By
            continuing to use the Site after we post any such changes, you accept the Terms and Conditions, as modified.
          </P>
        </PolicySection>

        <PolicySection title="Description of Services">
          <P>
            {N} provides AI-powered software applications, websites, and business systems, including ResumeCoach,
            BlogCraft, ImageCrafter, the Local Service OS for service businesses, and infrastructure advisory services.
            Our services may include integrations with third-party platforms to enhance functionality.
          </P>
        </PolicySection>

        <PolicySection title="Intellectual Property Rights">
          <PolicySub>Our Limited License to You</PolicySub>
          <P>
            This Site and all the materials available on the Site are the property of {N} and/or our affiliates or
            licensors and are protected by copyright, trademark, and other intellectual property laws. The Site is
            provided solely for your use in connection with our products and services.
          </P>
          <P>
            You may not use the Site or the materials available on the Site in a manner that constitutes an infringement
            of our rights or that has not been authorized by us. You may not reverse-engineer, copy, or redistribute our
            software or services.
          </P>
          <P>
            Unless explicitly authorized, you may not modify, copy, reproduce, republish, upload, post, transmit,
            translate, sell, create derivative works, exploit, or distribute in any manner or medium any material from
            the Site. However, you may download and/or print one copy of individual pages for your personal,
            non-commercial use, provided that you keep intact all copyright and other proprietary notices.
          </P>
          <PolicySub>Content You Create</PolicySub>
          <P>Content you create using our tools remains yours.</P>
          <PolicySub>Your License to Us</PolicySub>
          <P>
            By posting or submitting any material (including comments, blog entries, social media posts, photos, and
            videos) to us via the Site, internet groups, or other digital venues, you represent that you own the material
            or have obtained the necessary permissions. You grant us a royalty-free, perpetual, irrevocable,
            non-exclusive, worldwide license to use, modify, transmit, sell, exploit, create derivative works from,
            distribute, and publicly perform or display such material. This license does not extend to content you
            create with our tools for your own use, or to data accessed through your connected accounts.
          </P>
        </PolicySection>

        <PolicySection title="Registration & Passwords">
          <P>
            To access certain features of the Site, you may be required to register and create an account. You agree to
            provide accurate, current, and complete information during the registration process. You are responsible for
            maintaining the confidentiality of your login credentials and for all activities conducted under your
            account.
          </P>
          <P>
            If you suspect unauthorized use of your account, notify us immediately at{' '}
            <A href={`mailto:${COMPANY.email}`}>{COMPANY.email}</A>. We are not liable for any loss or damage arising
            from your failure to comply with this obligation.
          </P>
        </PolicySection>

        <PolicySection title="Third-Party API Integrations">
          <P>
            Our services may allow you to connect third-party accounts (such as Upwork, QuickBooks/Intuit, YouTube, and others)
            via OAuth or similar authorization mechanisms. By connecting a third-party account:
          </P>
          <List
            items={[
              <>
                You authorize {N} to access and use data from those platforms as described in our{' '}
                <A href="/privacy">Privacy Policy</A>
              </>,
              'You represent that you have the authority to grant such access and that doing so does not violate any agreement with the third-party platform',
              'You understand that our services depend on the availability and functionality of third-party APIs, which may change without notice',
              'You may revoke access at any time through your account settings or directly on the third-party platform',
            ]}
          />
          <PolicySub>Upwork Integration</PolicySub>
          <P>
            Our Upwork integration provides AI-powered job discovery, matching, and proposal drafting assistance. We
            access job listings and marketplace data to help you find relevant opportunities. We do not automatically
            submit proposals or take actions on your Upwork account without your explicit confirmation. You remain solely
            responsible for all interactions and agreements on the Upwork platform.
          </P>
          <PolicySub>QuickBooks / Intuit Integration</PolicySub>
          <P>
            Our QuickBooks integration provides business analytics and financial reporting features. You are responsible
            for ensuring the accuracy of your financial data and for compliance with any applicable financial
            regulations.
          </P>
          <PolicySub>YouTube API Services</PolicySub>
          <P>
            Some of our services use YouTube API Services to upload, publish and update videos, and to read analytics,
            for YouTube channels connected to them. By using any feature of our services that uses YouTube API
            Services, you agree to be bound by the{' '}
            <A href="https://www.youtube.com/t/terms">YouTube Terms of Service</A>. Your use of those features is also
            subject to the <A href="https://policies.google.com/privacy">Google Privacy Policy</A> and to our{' '}
            <A href="/privacy">Privacy Policy</A>. You can revoke {N}&apos;s access to your YouTube data at any time on
            the{' '}
            <A href="https://security.google.com/settings/security/permissions">Google security settings page</A>.
          </P>
          <PolicySub>Data Usage &amp; Limitations</PolicySub>
          <P>
            Data accessed through third-party integrations is used solely to provide and improve our services as
            described in our Privacy Policy. We do not sell your data or third-party account data to anyone, share it
            with other users, use it for purposes unrelated to the services you requested, or retain it beyond what is
            necessary to provide our services.
          </P>
          <PolicySub>Your Responsibility for Connected Accounts</PolicySub>
          <P>
            You are solely responsible for your interactions on third-party platforms. {N} provides tools and
            suggestions, but all decisions, submissions, and actions on connected platforms are your responsibility.
          </P>
        </PolicySection>

        <PolicySection title="AI-Generated Content">
          <P>
            Our services use artificial intelligence to generate content such as résumés, blog posts, job proposals, and
            other text. AI-generated content is provided as a starting point and may require your review and editing. We
            do not guarantee the accuracy, completeness, or suitability of AI-generated content for any particular
            purpose. You are responsible for reviewing and approving all content before use.
          </P>
        </PolicySection>

        <PolicySection title="Disclaimers">
          <P>
            Throughout the Site, we may provide links and pointers to Internet sites maintained by third parties. Our
            linking to such third-party sites does not imply an endorsement or sponsorship of such sites or the
            information, products, or services offered on or through the sites.
          </P>
          <P>
            The information, products, and services offered on or through the Site are provided &quot;as is&quot; and
            without warranties of any kind, either express or implied. To the fullest extent permissible pursuant to
            applicable law, we disclaim all warranties, including implied warranties of merchantability and fitness for
            a particular purpose.
          </P>
          <P>
            You agree at all times to indemnify and hold harmless {N}, its affiliates, and their respective officers,
            directors, agents, and employees from any claims, causes of action, damages, liabilities, costs, and
            expenses arising out of or related to your breach of any obligation, warranty, or representation under these
            Terms and Conditions.
          </P>
        </PolicySection>

        <PolicySection title="Limitation of Liability">
          <P>
            To the maximum extent permitted by law, {N} shall not be liable for any indirect, incidental, special,
            consequential, or punitive damages, including but not limited to loss of profits, data, or business
            opportunities, arising from your use of our services or any third-party integrations. Our total liability
            for any claim shall not exceed the amount you paid us in the 12 months preceding the claim.
          </P>
        </PolicySection>

        <PolicySection title="Online Commerce">
          <P>
            Certain sections of the Site may allow you to purchase products and services from third-party vendors. We
            are not responsible for the quality, accuracy, timeliness, reliability, or any other aspect of these
            products and services. If you make a purchase from a third party linked through the Site, the information
            obtained during your visit, including payment information, may be collected by both the merchant and us.
          </P>
          <P>
            Your participation in any dealings with third-party vendors is solely between you and the third party. {N}{' '}
            shall not be responsible for any loss or damage incurred as a result of such dealings.
          </P>
        </PolicySection>

        <PolicySection title="Termination">
          <P>
            We reserve the right to terminate or suspend your access to the Site, without notice, if we determine that
            you have violated these Terms and Conditions or engaged in conduct that we deem inappropriate or unlawful.
            Upon termination, you must cease all use of the Site and any content obtained from it. You may terminate
            your account at any time by contacting us, and we will delete your data in accordance with our Privacy
            Policy.
          </P>
        </PolicySection>

        <PolicySection title="Governing Law">
          <P>
            These Terms and Conditions shall be governed by and construed in accordance with the laws of the State of{' '}
            {COMPANY.governingState}, without regard to its conflict of law provisions. Any dispute arising under these
            Terms shall be resolved exclusively through binding arbitration in {COMPANY.arbitrationVenue}.
          </P>
        </PolicySection>

        <PolicySection id="contact" title="Changes to Terms and Conditions">
          <P>
            We may update these Terms and Conditions from time to time. The latest version will always be available on
            our website with the effective date.
          </P>
          <P>For any questions regarding these Terms and Conditions, please contact us at:</P>
          <address className="not-italic text-gray-600 dark:text-gray-300 leading-relaxed">
            <strong>{N}</strong>
            <br />
            {COMPANY_ADDRESS_LINE}
            <br />
            Phone: <A href={`tel:${COMPANY.phoneTel}`}>{COMPANY.phoneDisplay}</A>
            <br />
            Email: <A href={`mailto:${COMPANY.email}`}>{COMPANY.email}</A>
            <br />
            Website: <A href={SITE}>{SITE}</A>
          </address>
          <P>By using our website and services, you consent to these Terms and Conditions.</P>
        </PolicySection>
      </PolicyPage>
    </MarketingLayout>
  );
}
