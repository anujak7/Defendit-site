import SitePageLayout from "@/components/SitePageLayout";
import { CONTACT_EMAIL, CONTACT_PHONE, SUPPORT_HOURS } from "@/lib/company";

const RefundPolicy = () => (
  <SitePageLayout title="Refund & Cancellation Policy" description="Draft policy covering SaaS subscriptions, direct Defendit services and bookings supplied by independent security providers." ownerReview>
    <section className="space-y-4">
      <p>This page is a draft. Refund amounts, eligibility, cancellation cutoffs, deductions, approval authority and processing timelines have not been approved. Each is marked <strong>[OWNER APPROVAL REQUIRED]</strong> and must be finalized before this page is treated as company policy.</p>
      <p>There is no payment checkout on this website. A refund request applies only to a payment shown in a confirmed order, invoice or booking record.</p>
    </section>

    <section className="space-y-4">
      <h2>1. SaaS subscriptions</h2>
      <ul>
        <li><strong>Cancellation:</strong> request cancellation using the channel and notice period stated in the subscription order. The cancellation channel, notice period, renewal stop date and any cancellation fee are <strong>[OWNER APPROVAL REQUIRED]</strong>.</li>
        <li><strong>Renewals:</strong> whether a subscription renews automatically, when a renewal charge is due and how to stop a renewal must be stated before subscription acceptance. These conditions are <strong>[OWNER APPROVAL REQUIRED]</strong>.</li>
        <li><strong>Refund eligibility:</strong> eligibility for initial, renewal, unused-period, partial-period or post-termination refunds is <strong>[OWNER APPROVAL REQUIRED]</strong>.</li>
        <li><strong>Access after cancellation:</strong> the end date for access, data export and account closure must be stated in the subscription terms and is <strong>[OWNER APPROVAL REQUIRED]</strong>.</li>
      </ul>
    </section>

    <section className="space-y-4">
      <h2>2. Security services supplied directly by Defendit</h2>
      <ul>
        <li><strong>Cancellation or rescheduling:</strong> use the contact channel in the confirmed booking. Cutoff times, fees and rescheduling options are <strong>[OWNER APPROVAL REQUIRED]</strong>.</li>
        <li><strong>Service unavailability:</strong> if Defendit cannot supply a confirmed service, available alternatives, cancellation rights and refund eligibility must be explained to the customer. The applicable rule and any refund amount are <strong>[OWNER APPROVAL REQUIRED]</strong>.</li>
        <li><strong>Customer cancellation:</strong> refund eligibility and any permitted deduction depend on the confirmed booking terms and remain <strong>[OWNER APPROVAL REQUIRED]</strong>.</li>
      </ul>
    </section>

    <section className="space-y-4">
      <h2>3. Security services supplied by independent providers</h2>
      <p>Before a booking is accepted, the confirmation must identify the independent supplier, the contracting party, the payment recipient and the party responsible for deciding a cancellation or refund request. Refund and settlement rules must match that disclosed relationship and any approved payment arrangement. Eligibility, deductions and timelines are <strong>[OWNER APPROVAL REQUIRED]</strong>.</p>
      <p>This website does not enable third-party collections, split settlement or provider payouts.</p>
    </section>

    <section className="space-y-4">
      <h2>4. Duplicate, failed or unrecognized payments</h2>
      <ul>
        <li>For a possible duplicate payment, request a review with the order or booking reference and transaction reference for each charge.</li>
        <li>If a payment appears to have failed but the customer’s account was debited, provide the transaction reference so the payment status can be checked with the payment provider, if one was used.</li>
        <li>If a payment is not recognized, contact the customer’s bank or payment provider as appropriate and notify Defendit using the contact details below.</li>
        <li>Eligibility, investigation steps, refund amount and resolution timelines for these cases are <strong>[OWNER APPROVAL REQUIRED]</strong>. Do not send card numbers, CVVs, passwords or one-time passcodes.</li>
      </ul>
    </section>

    <section className="space-y-4">
      <h2>5. How to request a cancellation or refund</h2>
      <p>Contact Defendit with your name, order or booking reference, payment transaction reference if relevant, the service or subscription, and a short explanation. Use the contact details below. Required evidence, acknowledgement time and decision process are <strong>[OWNER APPROVAL REQUIRED]</strong>.</p>
      <p>Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Phone: <a href={`tel:${CONTACT_PHONE}`}>{CONTACT_PHONE}</a>. Support hours: {SUPPORT_HOURS}.</p>
      <p><strong>Refund amount and processing timeline: [OWNER APPROVAL REQUIRED]. No guaranteed refund period is stated.</strong></p>
    </section>
  </SitePageLayout>
);

export default RefundPolicy;
