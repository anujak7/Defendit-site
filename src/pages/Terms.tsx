import SitePageLayout from "@/components/SitePageLayout";
import { CONTACT_EMAIL, CONTACT_PHONE, SUPPORT_HOURS } from "@/lib/company";

const Terms = () => (
  <SitePageLayout title="Terms & Conditions" description="Terms for using the Defendit website, enquiring about software and requesting professional security services.">
    <section className="space-y-4">
      <h2>1. Company and scope</h2>
      <p>Defendit is the brand of Scoutrl Private Limited, an Indian company. These terms apply to the website and enquiries about (a) B2B security management software and digital solutions and (b) professional security services requested through Defendit.</p>
      <p>A specific SaaS order or security-service booking may include additional terms. The quote or booking confirmation identifies the scope and the terms that apply before you accept it.</p>
    </section>

    <section className="space-y-4">
      <h2>2. SaaS accounts and subscriptions</h2>
      <ul>
        <li><strong>Registration:</strong> provide accurate business and account information, keep login credentials secure and report suspected unauthorised access.</li>
        <li><strong>Subscription and billing:</strong> the accepted order states product scope, price, applicable taxes, billing frequency, due dates and renewal conditions.</li>
        <li><strong>Access and activation:</strong> account access begins after the order and activation requirements are confirmed. Product scope and any support commitments are stated in the subscription offer.</li>
        <li><strong>Acceptable use:</strong> use the software lawfully. Do not interfere with its security or availability, attempt unauthorised access or infringe another person’s rights.</li>
        <li><strong>Cancellation and termination:</strong> the subscription terms state how to cancel, when access ends, and how suspension, termination and any available data export are handled.</li>
        <li><strong>Intellectual property:</strong> each party retains its pre-existing intellectual property. The customer receives the software access rights stated in the accepted subscription order.</li>
      </ul>
    </section>

    <section className="space-y-4">
      <h2>3. Professional security service requests</h2>
      <ul>
        <li><strong>Request:</strong> an enquiry does not reserve personnel or create a booking.</li>
        <li><strong>Confirmation:</strong> the service scope, location, schedule, supplier, price, taxes, payment recipient and applicable terms are shared for acceptance before a booking is confirmed.</li>
        <li><strong>Customer responsibilities:</strong> provide accurate requirements and lawful instructions, disclose relevant site conditions and follow reasonable arrangements stated in the booking confirmation.</li>
        <li><strong>Provider responsibilities:</strong> the booking confirmation identifies the entity supplying the service and the responsibilities it has accepted.</li>
        <li><strong>Availability and fulfilment:</strong> service area, personnel and schedule depend on individual confirmation. A request does not guarantee availability or acceptance.</li>
        <li><strong>Cancellation and rescheduling:</strong> the booking confirmation states how to cancel or reschedule and any applicable notice, fees or refund conditions.</li>
        <li><strong>Pricing and payment:</strong> the accepted quote or booking confirmation states the price, tax treatment, payment recipient and due date.</li>
      </ul>
    </section>

    <section className="space-y-4">
      <h2>4. Independent security providers</h2>
      <p>A requested service may be supplied by Scoutrl Private Limited or by an independent security agency or service provider. Defendit does not claim to directly supply every service. Before a booking is accepted, its confirmation identifies the supplier, Defendit’s role, the contracting party and the payment recipient. Any collection or settlement arrangement is described in that confirmation.</p>
      <p>This website does not collect payments for independent-provider services and does not offer marketplace checkout, split settlement or provider payouts.</p>
    </section>

    <section className="space-y-4">
      <h2>5. Payments, taxes and refunds</h2>
      <p>Payments for Defendit SaaS subscriptions and services directly supplied by Defendit are separate from payments for independent-provider services. Applicable taxes and payment terms are shown in the accepted order, quote or invoice. This website does not currently offer checkout or represent that international payments are enabled.</p>
      <p>Cancellation and refund requests are handled under the <a href="/refund-cancellation">Refund & Cancellation Policy</a> and the applicable order or booking terms.</p>
    </section>

    <section className="space-y-4">
      <h2>6. Privacy</h2>
      <p>Personal information is handled as described in the <a href="/privacy">Privacy Policy</a>. Do not submit payment card numbers, CVVs, passwords or one-time passcodes through website enquiry forms.</p>
    </section>

    <section className="space-y-4">
      <h2>7. Disputes and applicable law</h2>
      <p>Contact Defendit using the details below if you have a concern about an enquiry, subscription or booking. These terms are governed by the laws of India, subject to applicable law and any specific terms in an accepted order or booking.</p>
    </section>

    <section className="space-y-4">
      <h2>8. Changes and customer support</h2>
      <p>Updates to these terms will be posted on this page. Contact support at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or <a href={`tel:${CONTACT_PHONE}`}>{CONTACT_PHONE}</a>. Support hours: {SUPPORT_HOURS}.</p>
    </section>
  </SitePageLayout>
);

export default Terms;
