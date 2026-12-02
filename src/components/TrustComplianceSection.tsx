import { FileCheck2, ShieldCheck, Users } from "lucide-react";

const TrustComplianceSection = () => (
  <section id="trust" className="border-t border-neutral-800 bg-black py-24">
    <div className="container mx-auto px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">Provider and compliance information</h1>
        <p className="mt-4 text-lg leading-relaxed text-neutral-400">The provider and regulatory details relevant to a security engagement depend on the service and the entity supplying it. Ask for the applicable information in writing before confirming a booking.</p>
      </div>
      <div className="mb-8 rounded-2xl border border-amber-700/60 bg-amber-950/30 p-5 text-sm leading-relaxed text-amber-100"><strong>OWNER REVIEW REQUIRED:</strong> The company has not provided licence numbers, certifications, verification procedures or provider agreements for publication. No blanket claim of PSARA licensing, police verification or background screening is made here.</div>
      <div className="grid gap-6 md:grid-cols-3">
        <article className="rounded-2xl border border-neutral-800 bg-neutral-950 p-7"><ShieldCheck className="mb-4 h-8 w-8 text-white" /><h2 className="mb-3 font-semibold text-white">Supplier identity</h2><p className="text-sm leading-relaxed text-neutral-400">The booking confirmation should state whether Scouteral Private Limited or an independent provider supplies the requested service.</p></article>
        <article className="rounded-2xl border border-neutral-800 bg-neutral-950 p-7"><FileCheck2 className="mb-4 h-8 w-8 text-white" /><h2 className="mb-3 font-semibold text-white">Documents and permissions</h2><p className="text-sm leading-relaxed text-neutral-400">Any applicable licence, certification and service-specific documentation must be confirmed for the actual supplier and service location.</p></article>
        <article className="rounded-2xl border border-neutral-800 bg-neutral-950 p-7"><Users className="mb-4 h-8 w-8 text-white" /><h2 className="mb-3 font-semibold text-white">Provider responsibilities</h2><p className="text-sm leading-relaxed text-neutral-400">The written booking terms must identify the parties, responsibilities, payment recipient and process for raising a service concern.</p></article>
      </div>
    </div>
  </section>
);

export default TrustComplianceSection;
