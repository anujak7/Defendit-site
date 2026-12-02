import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_PHONE, REGISTERED_OFFICE, SUPPORT_HOURS } from "@/lib/company";

const ContactSection = () => (
  <section id="contact" className="relative overflow-hidden border-t border-neutral-800 bg-black py-24">
    <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/40 to-black" />
    <div className="container relative z-10 mx-auto max-w-5xl px-6">
      <div className="mb-14 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.2em] text-neutral-500">Scoutrl Private Limited · India</p>
        <h1 className="mb-5 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">Contact Defendit</h1>
        <p className="mx-auto max-w-3xl text-lg leading-relaxed text-neutral-400">For B2B software enquiries, professional security service requests, or general questions, contact our team. A service request is subject to location, scope, supplier and availability confirmation.</p>
      </div>

      <div className="mx-auto grid max-w-3xl gap-5 sm:grid-cols-2">
        <div className="flex items-start gap-4 rounded-2xl border border-neutral-800 bg-neutral-950 p-6 sm:col-span-2">
          <Mail className="mt-1 h-5 w-5 shrink-0 text-white" />
          <div><h2 className="font-semibold text-white">Business email</h2><a href={`mailto:${CONTACT_EMAIL}`} className="mt-1 inline-block text-neutral-300 underline underline-offset-4">{CONTACT_EMAIL}</a></div>
        </div>
        <div className="flex items-start gap-4 rounded-2xl border border-neutral-800 bg-neutral-950 p-6">
          <MapPin className="mt-1 h-5 w-5 shrink-0 text-white" />
          <div><h2 className="font-semibold text-white">Registered office</h2><p className="mt-1 text-neutral-400">{REGISTERED_OFFICE}</p></div>
        </div>
        <div className="flex items-start gap-4 rounded-2xl border border-neutral-800 bg-neutral-950 p-6">
          <Phone className="mt-1 h-5 w-5 shrink-0 text-white" />
          <div><h2 className="font-semibold text-white">Phone</h2><a href={`tel:${CONTACT_PHONE}`} className="mt-1 inline-block text-neutral-400 underline underline-offset-4">{CONTACT_PHONE}</a><h3 className="mt-4 font-semibold text-white">Support hours</h3><p className="mt-1 text-neutral-400">{SUPPORT_HOURS}</p></div>
        </div>
      </div>
      <a href="https://www.linkedin.com/company/defendit.in" target="_blank" rel="noopener noreferrer" className="mx-auto mt-8 inline-flex items-center gap-2 text-neutral-300 underline underline-offset-4 transition hover:text-white">
        <Linkedin className="h-5 w-5" /> Connect with Defendit on LinkedIn
      </a>
    </div>
  </section>
);

export default ContactSection;
