import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { CONTACT_EMAIL } from "@/lib/company";
import SitePageLayout from "@/components/SitePageLayout";

const Pricing = () => {
  const openEmailDraft = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `Defendit enquiry: ${String(form.get("enquiryType"))}`;
    const body = [
      `Name: ${String(form.get("name"))}`,
      `Business: ${String(form.get("business") || "Not provided")}`,
      `Email: ${String(form.get("email"))}`,
      `Phone: ${String(form.get("phone") || "Not provided")}`,
      `Enquiry type: ${String(form.get("enquiryType"))}`,
      `Location: ${String(form.get("location") || "Not provided")}`,
      `Preferred date (service enquiries): ${String(form.get("serviceDate") || "Not provided")}`,
      "",
      "Requirements:",
      String(form.get("requirements")),
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <SitePageLayout title="Pricing / Request a Quote" description="Pricing is shared after the product or service scope is understood. SaaS subscriptions, direct Defendit services and independent-provider services have different commercial and payment arrangements." ownerReview>
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-neutral-800 bg-neutral-950 p-7">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-neutral-400">Flow A · Direct payments</p>
          <h2 className="mb-3">Defendit products and directly supplied services</h2>
          <p>Applies to Defendit SaaS subscriptions and security services supplied directly by Defendit. Prices, taxes, billing and renewal conditions are stated in the applicable quote, order or subscription terms.</p>
          <p className="mt-4 text-sm text-neutral-500">No checkout or payment collection is enabled on this website. Payment can be requested only after scope and terms are confirmed.</p>
        </section>
        <section className="rounded-2xl border border-amber-700/60 bg-amber-950/20 p-7">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-amber-200">Flow B · Independent providers</p>
          <h2 className="mb-3 text-white">Third-party service collections and settlements</h2>
          <p className="text-neutral-300">If an independent agency or provider supplies a service, the supplier, contracting party, payment recipient and settlement process must be disclosed and approved for that booking.</p>
          <p className="mt-4 text-sm text-amber-100">Marketplace checkout, third-party collection and provider settlement are not implemented or enabled here. Separate written Razorpay approval and compliance confirmation are required before adding this flow.</p>
        </section>
      </div>

      <section className="space-y-4">
        <h2>Request pricing or service availability</h2>
        <p>Choose the enquiry type and provide enough detail for a response. A request is not a confirmed booking or subscription.</p>
        <form onSubmit={openEmailDraft} className="grid gap-5 rounded-2xl border border-neutral-800 bg-neutral-950 p-6 sm:grid-cols-2 sm:p-8">
          <label className="space-y-2 text-sm text-neutral-300">Name <input required name="name" autoComplete="name" className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-3 text-white outline-none focus:border-neutral-400" /></label>
          <label className="space-y-2 text-sm text-neutral-300">Business / agency (optional) <input name="business" autoComplete="organization" className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-3 text-white outline-none focus:border-neutral-400" /></label>
          <label className="space-y-2 text-sm text-neutral-300">Email <input required type="email" name="email" autoComplete="email" className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-3 text-white outline-none focus:border-neutral-400" /></label>
          <label className="space-y-2 text-sm text-neutral-300">Phone (optional) <input type="tel" name="phone" autoComplete="tel" className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-3 text-white outline-none focus:border-neutral-400" /></label>
          <label className="space-y-2 text-sm text-neutral-300 sm:col-span-2">Enquiry type <select required name="enquiryType" defaultValue="" className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-3 text-white outline-none focus:border-neutral-400"><option value="" disabled>Select one</option><option>B2B SaaS subscription</option><option>Direct Defendit security service</option><option>Independent-provider security service</option><option>General enquiry</option></select></label>
          <label className="space-y-2 text-sm text-neutral-300">Service / business location (optional) <input name="location" autoComplete="address-level2" className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-3 text-white outline-none focus:border-neutral-400" /></label>
          <label className="space-y-2 text-sm text-neutral-300">Preferred service date (optional) <input type="date" name="serviceDate" className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-3 text-white outline-none focus:border-neutral-400" /></label>
          <label className="space-y-2 text-sm text-neutral-300 sm:col-span-2">Requirements <textarea required name="requirements" rows={5} className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-3 text-white outline-none focus:border-neutral-400" placeholder="Describe your software or service requirements. Do not include payment card details or sensitive identity documents." /></label>
          <div className="sm:col-span-2">
            <button type="submit" className="rounded-full bg-white px-7 py-4 font-semibold text-black transition hover:bg-neutral-200">Open email draft</button>
            <p className="mt-3 text-sm leading-relaxed text-neutral-500">This form opens a draft in your email application; your enquiry is sent only if you send that email. Recipient: <a href={`mailto:${CONTACT_EMAIL}`} className="text-neutral-300 underline underline-offset-4">{CONTACT_EMAIL}</a>.</p>
          </div>
        </form>
      </section>

      <p className="text-sm text-neutral-500">Read our <Link to="/refund-cancellation">Refund & Cancellation Policy</Link> and <Link to="/digital-service-delivery">Digital Service Delivery Policy</Link>. Both are marked for owner approval.</p>
    </SitePageLayout>
  );
};

export default Pricing;
