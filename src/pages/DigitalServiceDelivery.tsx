import SitePageLayout from "@/components/SitePageLayout";
import { CONTACT_EMAIL, CONTACT_PHONE, SUPPORT_HOURS } from "@/lib/company";

const DigitalServiceDelivery = () => (
  <SitePageLayout title="Shipping / Digital Service Delivery Policy" description="How SaaS access and professional security service requests are acknowledged, confirmed and fulfilled.">
    <section className="space-y-4">
      <p>Defendit provides digital software access and accepts requests for professional security services. The website does not sell physical products for shipment. Delivery and fulfilment arrangements are stated in the applicable subscription order or confirmed booking.</p>
    </section>

    <section className="space-y-4">
      <h2>1. SaaS account creation and digital access</h2>
      <ol className="list-decimal space-y-2 pl-6">
        <li>After the product scope and subscription order are accepted, the customer provides the account details needed for setup.</li>
        <li>Defendit creates or enables the account when the agreed activation conditions are met.</li>
        <li>Access instructions and onboarding information are sent to the business contact through the channel stated in the subscription order.</li>
        <li>Any activation or onboarding schedule is provided with the subscription offer; no general delivery time is promised on this page.</li>
      </ol>
      <p>Subscription fees, billing, renewal and cancellation are governed by the accepted subscription terms. See the <a href="/terms">Terms & Conditions</a> and <a href="/refund-cancellation">Refund & Cancellation Policy</a>.</p>
    </section>

    <section className="space-y-4">
      <h2>2. Professional security service requests</h2>
      <ol className="list-decimal space-y-2 pl-6">
        <li><strong>Request acknowledgement:</strong> after receiving an enquiry by email or phone, Defendit responds using the contact channel provided. Response time can vary.</li>
        <li><strong>Availability review:</strong> the location, requested service, dates and requirements are checked. Coverage and availability are not assumed.</li>
        <li><strong>Booking confirmation:</strong> the service scope, supplier identity, price, payment recipient, schedule and applicable terms are shared for acceptance. A request alone is not a booking.</li>
        <li><strong>Scheduling and fulfilment:</strong> fulfilment follows the confirmed booking. The supplier and schedule are stated in that confirmation.</li>
        <li><strong>Unavailable service:</strong> if a request cannot be fulfilled, Defendit informs the customer and discusses the options available under the booking terms.</li>
      </ol>
    </section>

    <section className="space-y-4">
      <h2>3. Physical shipment</h2>
      <p>No physical products are currently offered for shipment through this website.</p>
    </section>

    <section className="space-y-4">
      <h2>4. Support</h2>
      <p>Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Phone: <a href={`tel:${CONTACT_PHONE}`}>{CONTACT_PHONE}</a>. Support hours: {SUPPORT_HOURS}.</p>
    </section>
  </SitePageLayout>
);

export default DigitalServiceDelivery;
