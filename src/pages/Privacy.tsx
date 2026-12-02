import SitePageLayout from "@/components/SitePageLayout";
import { CONTACT_EMAIL, REGISTERED_OFFICE } from "@/lib/company";

const Privacy = () => (
  <SitePageLayout title="Privacy Policy" description="How Defendit handles information used for website enquiries, SaaS accounts and professional security service requests.">
    <section className="space-y-4">
      <h2>1. Who is responsible</h2>
      <p>Defendit is the brand of Scoutrl Private Limited, India. Registered office: <strong>{REGISTERED_OFFICE}</strong>.</p>
    </section>

    <section className="space-y-4">
      <h2>2. Information used</h2>
      <ul>
        <li><strong>Identity and contact details:</strong> name, business email, phone number and information included in an enquiry.</li>
        <li><strong>Business account information:</strong> organisation name, role, account identifiers and information needed to administer a SaaS subscription.</li>
        <li><strong>Security booking information:</strong> requested service, location, schedule, operational requirements and communications needed to assess or fulfil a request.</li>
        <li><strong>SaaS account and usage information:</strong> account setup details and product usage or diagnostic information needed to provide and maintain the software.</li>
        <li><strong>Payment status and transaction references:</strong> records needed to reconcile an invoice or confirm payment status for a payment flow that is offered.</li>
        <li><strong>Website analytics:</strong> the site uses Vercel Analytics to understand website usage and improve the site.</li>
      </ul>
      <p>The enquiry form does not ask for card details. Defendit does not ask customers to submit card numbers or CVVs through the website. If a payment gateway is used, its checkout handles payment credentials according to that provider’s process.</p>
    </section>

    <section className="space-y-4">
      <h2>3. How information is used</h2>
      <ul>
        <li>Respond to software, service, pricing and support enquiries.</li>
        <li>Set up and administer business accounts and subscription access under agreed terms.</li>
        <li>Assess service location, scope and availability and coordinate a confirmed booking.</li>
        <li>Maintain payment status and transaction references for an offered payment flow.</li>
        <li>Protect the website and accounts, troubleshoot issues and meet legal or accounting obligations.</li>
      </ul>
    </section>

    <section className="space-y-4">
      <h2>4. Sharing information</h2>
      <p>Information may be shared with personnel and service providers who need it to respond to an enquiry, operate the SaaS, host or secure the website, process a payment or meet a legal requirement.</p>
      <p>For a security service request that may be fulfilled by an independent provider, relevant contact and booking details may be shared as needed to assess or fulfil the request. The supplier and applicable relationship are identified before a booking is confirmed. This website does not collect payments for independent-provider services.</p>
    </section>

    <section className="space-y-4">
      <h2>5. Retention and security</h2>
      <p>Information is retained for as long as needed to respond to an enquiry, provide an agreed service, maintain business records or meet legal requirements. Access to personal information is limited to the purposes described in this policy and is handled using appropriate safeguards.</p>
    </section>

    <section className="space-y-4">
      <h2>6. Your requests and choices</h2>
      <p>Subject to applicable law and identity verification, you may contact the company to request access to, correction of or deletion of personal information, or to raise a privacy concern.</p>
      <p>Privacy contact: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
    </section>

    <section className="space-y-4">
      <h2>7. Children and third-party websites</h2>
      <p>Website enquiry forms are intended for business enquiries. Do not submit a child’s personal information through these forms unless legally authorised. External websites linked from this site have their own privacy terms.</p>
    </section>

    <section className="space-y-4">
      <h2>8. Updates and applicable law</h2>
      <p>Updates to this policy will be posted on this page. This policy operates subject to applicable laws of India. Contact <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with privacy questions.</p>
    </section>
  </SitePageLayout>
);

export default Privacy;
