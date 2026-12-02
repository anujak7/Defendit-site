import SitePageLayout from "@/components/SitePageLayout";
import { CONTACT_EMAIL, CONTACT_PHONE, SUPPORT_HOURS } from "@/lib/company";

const RefundPolicy = () => (
  <SitePageLayout title="Refund & Cancellation Policy" description="How to request a cancellation or refund for a SaaS subscription or a professional security service booking.">
    <section className="space-y-4">
      <p>The cancellation, refund eligibility, applicable fees and any processing period for a purchase are stated in its accepted subscription order or service booking. Review those terms before payment or booking confirmation. This website does not currently offer payment checkout.</p>
    </section>

    <section className="space-y-4">
      <h2>1. SaaS subscriptions</h2>
      <ul>
        <li><strong>Cancellation:</strong> contact Defendit using the details below and include the account or order reference. The effective date of cancellation and any notice requirement follow the accepted subscription terms.</li>
        <li><strong>Renewals:</strong> renewal frequency, charge date and how to stop renewal are stated in the subscription order.</li>
        <li><strong>Refunds:</strong> eligibility for initial charges, renewals, unused subscription time or cancellation is determined by the subscription terms and applicable law.</li>
        <li><strong>Access after cancellation:</strong> the subscription terms state when access ends and whether data export is available.</li>
      </ul>
    </section>

    <section className="space-y-4">
      <h2>2. Security services supplied directly by Defendit</h2>
      <ul>
        <li><strong>Cancellation or rescheduling:</strong> contact Defendit with the booking reference. Any applicable notice, fees and rescheduling options are set out in the confirmed booking.</li>
        <li><strong>Service unavailability:</strong> if a confirmed service cannot be supplied, Defendit will contact the customer about the available options under the booking terms.</li>
        <li><strong>Refunds:</strong> eligibility and any applicable amount are determined by the confirmed booking terms and applicable law.</li>
      </ul>
    </section>

    <section className="space-y-4">
      <h2>3. Services supplied by independent providers</h2>
      <p>Before accepting a booking, review the confirmation for the independent supplier, contracting party, payment recipient and the party responsible for cancellation or refund decisions. Contact Defendit using the details below; the request will be handled under the terms disclosed for that booking.</p>
      <p>This website does not collect payments for independent-provider services and does not offer split settlement or provider payouts.</p>
    </section>

    <section className="space-y-4">
      <h2>4. Duplicate, failed or unrecognized payments</h2>
      <ul>
        <li>For a possible duplicate charge, contact Defendit with the order or booking reference and transaction references for the charges.</li>
        <li>If a payment appears to have failed but your account was debited, provide the transaction reference so its status can be checked with the payment provider, if one was used.</li>
        <li>For an unrecognized payment, contact your bank or payment provider and notify Defendit.</li>
        <li>Do not send card numbers, CVVs, passwords or one-time passcodes. Any payment reversal or refund timing may depend on the payment provider and your bank.</li>
      </ul>
    </section>

    <section className="space-y-4">
      <h2>5. How to request a cancellation or refund</h2>
      <p>Send your name, order or booking reference, transaction reference if relevant, the service or subscription, and a short explanation. Defendit will review the request against the relevant order, booking and payment record, then respond using your contact details.</p>
      <p>Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Phone: <a href={`tel:${CONTACT_PHONE}`}>{CONTACT_PHONE}</a>. Support hours: {SUPPORT_HOURS}.</p>
    </section>
  </SitePageLayout>
);

export default RefundPolicy;
