import { Building2, Shield, Users } from "lucide-react";

const AboutSection = () => (
  <section id="about" className="border-t border-neutral-800 bg-neutral-950 py-24">
    <div className="container mx-auto px-6 lg:px-8">
      <div className="mb-14 max-w-3xl">
        <span className="mb-4 inline-block rounded-full bg-neutral-900 px-4 py-2 text-sm text-neutral-300">About Defendit</span>
        <h2 className="mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl">One company, two distinct security verticals</h2>
        <p className="text-lg leading-relaxed text-neutral-400">Defendit is the brand of Scouteral Private Limited, an India-based business with B2B security software and professional security service offerings. Each has its own scope, confirmation process and commercial terms.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8">
          <Building2 className="mb-5 h-9 w-9 text-white" />
          <h3 className="mb-3 text-xl font-semibold text-white">B2B SaaS and digital solutions</h3>
          <p className="leading-relaxed text-neutral-400">Security management software and digital solutions for businesses and security agencies. Specific modules, subscription terms, activation and support arrangements require owner confirmation before being presented as product commitments.</p>
        </article>
        <article className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8">
          <Shield className="mb-5 h-9 w-9 text-white" />
          <h3 className="mb-3 text-xl font-semibold text-white">On-demand security services</h3>
          <p className="leading-relaxed text-neutral-400">Customers may send a request for professional security services. The service provider, coverage, availability, price and booking are confirmed individually before a service is treated as booked.</p>
        </article>
      </div>
      <p className="mt-8 flex items-start gap-3 text-sm leading-relaxed text-neutral-500"><Users className="mt-0.5 h-5 w-5 shrink-0" />For a service supplied by an independent agency or provider, the booking confirmation must identify the supplier and explain the applicable contracting and payment relationship.</p>
    </div>
  </section>
);

export default AboutSection;
