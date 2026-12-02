import SitePageLayout from "@/components/SitePageLayout";
import { CONTACT_EMAIL, CONTACT_PHONE, SUPPORT_HOURS } from "@/lib/company";

const DigitalServiceDelivery = () => (
  <SitePageLayout title="Shipping / Digital Service Delivery Policy" description="How SaaS access and professional security service requests are acknowledged, confirmed and fulfilled." ownerReview>
    <section className="space-y-4">
      <p>This website offers digital software access and facilitates requests for professional services; it does not list physical products for shipment. This draft does not promise delivery or response times. Owner confirmation is required for the operational details marked below.</p>
    </section>

    <section className="space-y-4">
      <h2>1. SaaS account creation and digital access</h2>
      <ol className="list-decimal space-y-2 pl-6">
        <li>After the product scope and subscription order are accepted, the customer provides the account details requested for setup.</li>
        <li>Defendit creates or enables the account when the agreed activation conditions are met.</li>
        <li>Access instructions and onboarding information are sent to the confirmed business contact using the delivery channel agreed for that subscription.</li>
        <li>Activation requirements, delivery channel, onboarding steps and support contact are <strong>[OWNER MUST PROVIDE]</strong>. No activation or onboarding timeline is guaranteed here.</li>
      </ol>
      <p>Subscription fees, billing, renewal and cancellation are governed by the accepted subscription terms. See the <a href="/terms">Terms & Conditions</a> and <a href="/refund-cancellation">Refund & Cancellation Policy</a>.</p>
    </section>

    <section className="space-y-4">
      <h2>2. Professional security service requests</h2>
      <ol className="list-decimal space-y-2 pl-6">
        <li><strong>Request acknowledgement:</strong> a request may be acknowledged through the contact channel supplied by the customer. The acknowledgement method and response expectation are <strong>[OWNER MUST PROVIDE]</strong>.</li>
        <li><strong>Availability review:</strong> the location, requested category, dates and service requirements are checked. Coverage and availability are not assumed.</li>
        <li><strong>Booking confirmation:</strong> the service scope, supplier identity, price, payment recipient, schedule and applicable terms are provided for customer acceptance. A request alone is not a booking.</li>
        <li><strong>Scheduling and fulfilment:</strong> fulfilment follows the confirmed booking. The supplier and expected schedule are stated in that confirmation.</li>
        <li><strong>Unavailable service:</strong> if the request cannot be fulfilled, the customer is informed and any alternative, cancellation or refund is handled under the confirmed terms. Refund eligibility and timing remain <strong>[OWNER APPROVAL REQUIRED]</strong>.</li>
      </ol>
    </section>

    <section className="space-y-4">
      <h2>3. Physical shipment</h2>
      <p>No physical product shipping or delivery is represented by the current website. If a future order includes physical goods or documents, the company must publish the applicable shipping method, charges, delivery areas, timelines and return process before accepting that order.</p>
    </section>

    <section className="space-y-4">
      <h2>4. Support</h2>
      <p>Contact email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Phone: <a href={`tel:${CONTACT_PHONE}`}>{CONTACT_PHONE}</a>. Support hours: {SUPPORT_HOURS}.</p>
    </section>
  </SitePageLayout>
);

export default DigitalServiceDelivery;
