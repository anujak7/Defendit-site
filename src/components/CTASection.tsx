import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => (
  <section className="bg-black px-6 py-20 text-center">
    <h2 className="mb-5 text-3xl font-bold text-white sm:text-4xl">Discuss your security requirements</h2>
    <p className="mx-auto mb-8 max-w-2xl text-neutral-400">Share whether you are looking for business software or a professional security service. Availability and scope are confirmed before any booking or payment.</p>
    <Link to="/pricing" className="inline-flex items-center rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:bg-neutral-200">Pricing / Request a Quote <ArrowRight className="ml-2 h-5 w-5" /></Link>
  </section>
);

export default CTASection;
