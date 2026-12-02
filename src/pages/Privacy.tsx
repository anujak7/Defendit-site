import SitePageLayout from "@/components/SitePageLayout";
import { CONTACT_EMAIL, REGISTERED_OFFICE } from "@/lib/company";

const Privacy = () => (
  <SitePageLayout title="Privacy Policy" description="Draft explanation of personal information used for Defendit website enquiries, SaaS accounts and security service requests." ownerReview>
    <section className="space-y-4">
      <h2>1. Who is responsible</h2>
      <p>Defendit is the brand of Scouteral Private Limited, India. Registered office: <strong>{REGISTERED_OFFICE}</strong>. This draft policy must be reviewed against the company’s actual data practices, vendors, retention periods and applicable Indian law before publication as final policy.</p>
    </section>

    <section className="space-y-4">
      <h2>2. Information this website and the services may use</h2>
      <ul>
        <li><strong>Identity and contact details:</strong> name, business email, phone number and information included in an enquiry.</li>
        <li><strong>Business account information:</strong> organisation name, role, account identifiers and information needed to administer a SaaS subscription.</li>
        <li><strong>Security booking information:</strong> requested service, location, schedule, operational requirements and communications needed to assess or fulfil a request.</li>
        <li><strong>SaaS account and usage information:</strong> account setup details and product usage or diagnostic information needed to provide and maintain the software. Exact data fields and logs require owner confirmation.</li>
        <li><strong>Payment status and transaction references:</strong> records needed to reconcile an invoice or confirm payment status, when a payment flow is approved and used.</li>
        <li><strong>Website technical and analytics information:</strong> the site uses Vercel Analytics. Exact event fields, retention and any associated vendor processing need confirmation before this policy is final.</li>
      </ul>
      <p>The current enquiry form does not request card details. This policy does not claim that Defendit collects or stores card numbers or CVVs. If a payment gateway is later approved, its data handling and the company’s own records must be described accurately.</p>
    </section>

    <section className="space-y-4">
      <h2>3. Why information is used</h2>
      <ul>
        <li>Respond to software, service, pricing and support enquiries.</li>
        <li>Set up and administer business accounts and subscription access under agreed terms.</li>
        <li>Assess service location, scope and availability and coordinate a confirmed booking.</li>
        <li>Maintain payment status and transaction references for an approved direct payment flow.</li>
        <li>Protect the website and accounts, troubleshoot issues, and meet legal or accounting obligations.</li>
      </ul>
      <p>Final purposes, lawful basis or consent language, and required notices must be checked by the owner and counsel against actual processing.</p>
    </section>

    <section className="space-y-4">
      <h2>4. When information may be shared</h2>
      <p>Information may be shared with personnel or service providers who need it to respond to an enquiry, operate the SaaS, host or secure the website, process an approved payment, or meet a legal requirement.</p>
      <p>For a security service request that may be fulfilled by an independent provider, only relevant contact and booking details should be shared as needed to assess or fulfil the request. The provider identity, information shared and applicable relationship should be disclosed before the booking is confirmed. Any third-party collection or settlement flow is not enabled by this website.</p>
      <p>Hosting, analytics, support and payment vendors, their locations, roles and retention periods are <strong>[OWNER MUST CONFIRM]</strong>. No unconfirmed confidentiality or data-protection agreement is represented here.</p>
    </section>

    <section className="space-y-4">
      <h2>5. Retention and security</h2>
      <p>Retention periods and deletion procedures are <strong>[OWNER APPROVAL REQUIRED]</strong>. Information should be kept only as needed for the stated purpose, applicable legal requirements and resolution of relevant disputes. The technical and organisational security measures in use must be confirmed by the company before this section makes any assurance.</p>
    </section>

    <section className="space-y-4">
      <h2>6. Your requests and choices</h2>
      <p>Subject to applicable law and verification, you may contact the company to request access to, correction of, or deletion of personal information, or to raise a privacy concern. The response process, identity checks and any applicable exceptions require owner and counsel review.</p>
      <p>Privacy contact: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
    </section>

    <section className="space-y-4">
      <h2>7. Children and third-party websites</h2>
      <p>The company’s age-related practices and any limitations on who may submit an enquiry are <strong>[OWNER MUST CONFIRM]</strong>. External websites linked from this site have their own privacy terms.</p>
    </section>

    <section className="space-y-4">
      <h2>8. Updates and applicable law</h2>
      <p>This policy may be updated when the company’s data practices or applicable requirements change. The final effective date, notice process and any grievance contact are <strong>[OWNER MUST PROVIDE / APPROVE]</strong>. This policy is intended to operate subject to applicable laws of India and requires legal review before publication.</p>
    </section>
  </SitePageLayout>
);

export default Privacy;
