import SitePageLayout from "@/components/SitePageLayout";
import { CONTACT_EMAIL, CONTACT_PHONE, SUPPORT_HOURS } from "@/lib/company";

const Terms = () => (
  <SitePageLayout title="Terms & Conditions" description="Draft terms for the Defendit website, software enquiries and professional security service requests." ownerReview>
    <section className="space-y-4">
      <h2>1. Company and scope</h2>
      <p>Defendit is the brand of Scouteral Private Limited, an Indian company. These draft terms apply to this website and to discussions about the company’s two business verticals: (a) B2B security management software and digital solutions; and (b) professional security services requested through Defendit.</p>
      <p>These terms are not final until approved by the company. A signed agreement, accepted quote or booking confirmation may contain additional terms for a particular product or service.</p>
    </section>

    <section className="space-y-4">
      <h2>2. SaaS accounts, subscriptions and software access</h2>
      <ul>
        <li><strong>Registration:</strong> provide accurate business and account information, keep credentials secure, and promptly report suspected unauthorised access.</li>
        <li><strong>Subscription and billing:</strong> product scope, price, applicable taxes, billing frequency, payment due dates and renewal arrangements must be stated in the relevant order. These details are <strong>[OWNER APPROVAL REQUIRED]</strong>.</li>
        <li><strong>Access and activation:</strong> access is provided after the order, account requirements and activation conditions are confirmed. No feature set, service level or activation time is promised on this page.</li>
        <li><strong>Acceptable use:</strong> do not use the software unlawfully, interfere with its security or availability, attempt unauthorised access, or infringe another person’s rights.</li>
        <li><strong>Cancellation and termination:</strong> subscription cancellation, renewal stop dates, suspension grounds, data export and post-termination access are <strong>[OWNER APPROVAL REQUIRED]</strong> and must be set out in the order or subscription terms.</li>
        <li><strong>Intellectual property:</strong> each party retains its pre-existing rights. The software, brand and related materials remain with their respective owners; the customer receives only the access rights expressly granted in the applicable subscription agreement.</li>
      </ul>
    </section>

    <section className="space-y-4">
      <h2>3. Professional security service requests</h2>
      <ul>
        <li><strong>Request:</strong> a request is an enquiry and does not by itself reserve personnel or create a confirmed booking.</li>
        <li><strong>Confirmation:</strong> location, service scope, dates, provider identity, price, taxes, payment recipient and applicable terms must be shared for acceptance before a booking is confirmed.</li>
        <li><strong>Customer responsibilities:</strong> provide accurate service requirements and lawful instructions, identify relevant site conditions, and cooperate with reasonable arrangements disclosed in the booking confirmation.</li>
        <li><strong>Provider responsibilities:</strong> the written booking must identify the entity supplying the service and state the responsibilities it accepts. No blanket provider agreement or liability allocation is represented by these draft terms.</li>
        <li><strong>Availability and fulfilment:</strong> service area, personnel, schedule and fulfilment depend on individual confirmation. Submission of a request does not guarantee availability or acceptance.</li>
        <li><strong>Cancellation and rescheduling:</strong> the applicable procedure, cutoff, fees and refund eligibility must be provided in the booking confirmation and are <strong>[OWNER APPROVAL REQUIRED]</strong>.</li>
        <li><strong>Pricing and payment:</strong> the accepted quote or booking confirmation states the price, tax treatment, payment recipient and due date. No payment is due through this website.</li>
      </ul>
    </section>

    <section className="space-y-4">
      <h2>4. Independent security providers and payment relationships</h2>
      <p>Some requested services may be supplied by an independent security agency or service provider. Defendit does not claim to directly supply every service. Before a booking is accepted, the confirmation must clearly identify whether Scouteral Private Limited or the independent provider is the contracting supplier, what role Defendit performs, who receives payment, and whether any collection or settlement arrangement applies. The final contracting and payment model is <strong>[OWNER APPROVAL REQUIRED]</strong>.</p>
      <p>This website does not implement marketplace checkout, third-party collection, split settlement or provider payouts. No independent-provider payment flow should be offered unless the owner has confirmed the relevant product permissions and compliance requirements in writing.</p>
    </section>

    <section className="space-y-4">
      <h2>5. Payments, taxes and refunds</h2>
      <p>Direct payments for Defendit SaaS subscriptions and services directly supplied by Defendit are separate from payments for services supplied by independent providers. Any applicable taxes and payment terms will be stated in the confirmed order or invoice. The website does not currently offer a checkout or claim that international payments are enabled.</p>
      <p>Refund and cancellation requests are governed by the <a href="/refund-cancellation">Refund & Cancellation Policy</a>. Refund eligibility, amounts and processing timelines remain <strong>[OWNER APPROVAL REQUIRED]</strong>.</p>
    </section>

    <section className="space-y-4">
      <h2>6. Privacy</h2>
      <p>Personal information is handled as described in the <a href="/privacy">Privacy Policy</a>. The customer should not send payment card numbers, CVVs or identity documents through the public enquiry form.</p>
    </section>

    <section className="space-y-4">
      <h2>7. Disputes and applicable law</h2>
      <p>These terms are intended to be governed by the laws of India, subject to applicable law. The dispute escalation process and any agreed court or dispute-resolution venue are <strong>[OWNER APPROVAL REQUIRED]</strong>; no city or exclusive jurisdiction is specified here.</p>
    </section>

    <section className="space-y-4">
      <h2>8. Changes and support</h2>
      <p>Final terms should state how changes are communicated and when they take effect. Support hours: {SUPPORT_HOURS}. Response commitments and support procedures remain to be confirmed.</p>
      <p>Contact: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>; phone <a href={`tel:${CONTACT_PHONE}`}>{CONTACT_PHONE}</a>.</p>
    </section>
  </SitePageLayout>
);

export default Terms;
