import { CheckCircle2, ClipboardList, Mail, PackageCheck } from "lucide-react";

const serviceSteps = [
  { icon: ClipboardList, title: "Send a request", text: "Describe your security requirement, location and preferred schedule." },
  { icon: CheckCircle2, title: "Availability review", text: "Defendit checks the service scope, location and availability." },
  { icon: Mail, title: "Review the proposal", text: "Receive the proposed supplier, price, terms and next steps for confirmation." },
  { icon: PackageCheck, title: "Booking confirmation", text: "Scheduling and fulfilment follow only after the booking details are confirmed." },
];

const HowItWorksSection = () => (
  <section id="how-it-works" className="bg-black py-24">
    <div className="container mx-auto px-6 lg:px-8">
      <div className="mb-14 max-w-3xl">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">How requests and access work</h1>
        <p className="mt-4 text-lg leading-relaxed text-neutral-400">The SaaS and security-service processes are separate. Neither a service request nor a software enquiry creates a paid subscription or confirmed booking by itself.</p>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-7 sm:p-9">
          <h2 className="mb-7 text-2xl font-semibold text-white">Professional security service request</h2>
          <div className="space-y-6">
            {serviceSteps.map(({ icon: Icon, title, text }, index) => (
              <div key={title} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-sm font-semibold text-white">{index + 1}</div>
                <div><h3 className="font-semibold text-white">{title}</h3><p className="mt-1 text-sm leading-relaxed text-neutral-400">{text}</p></div>
                <Icon className="hidden h-5 w-5 text-neutral-500 sm:block" />
              </div>
            ))}
          </div>
          <p className="mt-7 text-sm text-neutral-500">Availability and service area are confirmed case by case. No automatic provider assignment is made by this website.</p>
        </div>

        <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-7 sm:p-9">
          <h2 className="mb-4 text-2xl font-semibold text-white">B2B SaaS subscription access</h2>
          <ol className="list-decimal space-y-4 pl-5 leading-relaxed text-neutral-300">
            <li>Business customers and security agencies contact Defendit to discuss their requirements.</li>
            <li>Product scope, subscription price, billing and renewal terms are confirmed in the applicable order or agreement.</li>
            <li>Account creation, activation, onboarding and support are arranged under the confirmed subscription terms.</li>
          </ol>
          <div className="mt-7 rounded-xl border border-amber-700/60 bg-amber-950/30 p-4 text-sm leading-relaxed text-amber-100"><strong>OWNER REVIEW REQUIRED:</strong> Product modules, activation process, support channel and billing cadence have not been supplied for confirmation.</div>
        </div>
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
