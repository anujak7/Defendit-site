import { Building2, CalendarDays, Car, Shield, Star, Users } from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  { icon: Shield, title: "Personal / bodyguard protection" },
  { icon: Users, title: "Event security / bouncer services" },
  { icon: Star, title: "VIP / executive protection" },
  { icon: Car, title: "Transport / escort services" },
  { icon: Building2, title: "Corporate or site security" },
  { icon: CalendarDays, title: "Other professional security needs" },
];

const ServicesSection = () => (
  <section id="services" className="bg-black py-24">
    <div className="container mx-auto px-6 lg:px-8">
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <span className="mb-4 inline-block rounded-full bg-white px-5 py-2 text-sm font-semibold text-black">Professional security services</span>
        <h1 className="mb-5 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">Request a service assessment</h1>
        <p className="text-lg leading-relaxed text-neutral-400">Tell us what you need and where. Defendit will check the service scope, location and availability, then share a quotation and the supplier details for your review.</p>
      </div>

      <div className="mb-8 rounded-2xl border border-amber-700/60 bg-amber-950/30 p-5 text-sm leading-relaxed text-amber-100">
        <strong>OWNER REVIEW REQUIRED:</strong> These request categories appeared in earlier website copy. The owner must confirm which categories are currently supplied, service locations, licensing details and provider arrangements before this list is treated as a final service catalogue.
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map(({ icon: Icon, title }) => (
          <article key={title} className="rounded-2xl border border-neutral-800 bg-neutral-950 p-7">
            <Icon className="mb-4 h-8 w-8 text-white" />
            <h2 className="mb-3 text-lg font-semibold text-white">{title}</h2>
            <p className="text-sm leading-relaxed text-neutral-400">Ask whether this service is available for your location and requested date. A request does not confirm a booking.</p>
          </article>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-neutral-800 bg-neutral-900/40 p-7 text-neutral-300">
        <h2 className="mb-3 text-xl font-semibold text-white">Request and confirmation process</h2>
        <ol className="list-decimal space-y-2 pl-5 leading-relaxed">
          <li>Share the service type, location, dates and requirements.</li>
          <li>Defendit checks whether the requested service can be arranged in that location and period.</li>
          <li>You receive the proposed scope, price, supplier identity and applicable terms for review.</li>
          <li>The service is booked only after you accept the written confirmation.</li>
        </ol>
        <p className="mt-4 text-sm text-neutral-500">No service coverage, response time, price or fulfilment is guaranteed until confirmed in writing.</p>
      </div>

      <div className="mt-10 text-center">
        <Link to="/pricing" className="inline-flex rounded-full bg-white px-7 py-4 font-semibold text-black transition hover:bg-neutral-200">Pricing / Request a Quote</Link>
      </div>
    </div>
  </section>
);

export default ServicesSection;
