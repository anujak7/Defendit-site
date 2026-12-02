import { Building2, CircleHelp, LifeBuoy, LockKeyhole } from "lucide-react";
import { Link } from "react-router-dom";
import SitePageLayout from "@/components/SitePageLayout";
import { CONTACT_PHONE, SUPPORT_HOURS } from "@/lib/company";

const Platform = () => (
  <SitePageLayout title="Platform / SaaS Solutions" description="Security management software and digital solutions for businesses and security agencies." ownerReview>
    <section className="space-y-4">
      <h2>Who the platform is for</h2>
      <p>Defendit’s B2B software offering is intended for businesses and security agencies looking for security management software or related digital solutions.</p>
    </section>

    <section className="grid gap-5 sm:grid-cols-2">
      <article className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6"><Building2 className="mb-4 h-7 w-7 text-white" /><h2 className="!mb-2 !text-lg">Software functionality</h2><p>The company has not yet supplied a confirmed product feature list. Functionality, modules, supported workflows, integrations and technical requirements are <strong>[OWNER MUST PROVIDE]</strong>.</p></article>
      <article className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6"><LockKeyhole className="mb-4 h-7 w-7 text-white" /><h2 className="!mb-2 !text-lg">Subscription access</h2><p>Software access is offered by subscription. The subscription scope, account registration steps, fees, billing frequency, renewal and cancellation terms require <strong>[OWNER APPROVAL REQUIRED]</strong>.</p></article>
      <article className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6"><CircleHelp className="mb-4 h-7 w-7 text-white" /><h2 className="!mb-2 !text-lg">Activation and onboarding</h2><p>Account creation, activation requirements, onboarding steps and access delivery will be described in the confirmed subscription offer. No activation timeline is promised on this page.</p></article>
      <article className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6"><LifeBuoy className="mb-4 h-7 w-7 text-white" /><h2 className="!mb-2 !text-lg">Support</h2><p>Phone: <a href={`tel:${CONTACT_PHONE}`}>{CONTACT_PHONE}</a>. Support hours: {SUPPORT_HOURS}. Response commitments are not confirmed; no service-level commitment is stated here.</p></article>
    </section>

    <section className="space-y-4">
      <h2>How to enquire</h2>
      <p>Business customers and security agencies can send an enquiry. Defendit will share product scope, pricing and subscription terms for review before account activation or payment.</p>
      <Link to="/pricing" className="inline-flex rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-neutral-200">Ask about SaaS pricing</Link>
    </section>
  </SitePageLayout>
);

export default Platform;
