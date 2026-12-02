import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import defenditLogo from "@/assets/defendit-logo.png";
import { CONTACT_EMAIL, CONTACT_PHONE, REGISTERED_OFFICE, SUPPORT_HOURS } from "@/lib/company";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Platform / SaaS Solutions", href: "/platform" },
  { label: "Professional Security Services", href: "/services" },
  { label: "Pricing / Request a Quote", href: "/pricing" },
  { label: "Contact Us", href: "/contact" },
];

const legalLinks = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Refund & Cancellation Policy", href: "/refund-cancellation" },
  { label: "Shipping / Digital Service Delivery", href: "/digital-service-delivery" },
];

const Footer = () => (
  <footer className="border-t border-neutral-800 bg-neutral-950">
    <div className="container mx-auto px-6 py-14 lg:px-8">
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 xl:grid-cols-4">
        <div className="space-y-4">
          <img src={defenditLogo} alt="Defendit" className="h-20 w-auto opacity-95" />
          <p className="text-sm leading-relaxed text-neutral-400">
            Defendit is the brand of Scouteral Private Limited, offering B2B security management software and digital solutions, alongside professional security service requests.
          </p>
        </div>

        <div>
          <h2 className="mb-4 font-semibold text-white">Explore</h2>
          <ul className="space-y-3 text-sm text-neutral-400">
            {companyLinks.map((link) => <li key={link.href}><a href={link.href} className="transition hover:text-white">{link.label}</a></li>)}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-semibold text-white">Policies</h2>
          <ul className="space-y-3 text-sm text-neutral-400">
            {legalLinks.map((link) => <li key={link.href}><a href={link.href} className="transition hover:text-white">{link.label}</a></li>)}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-semibold text-white">Contact</h2>
          <div className="space-y-4 text-sm text-neutral-400">
            <p className="flex items-start gap-3"><MapPin className="mt-1 h-4 w-4 shrink-0 text-neutral-500" /><span>Registered office: {REGISTERED_OFFICE}</span></p>
            <p className="flex items-start gap-3"><Mail className="mt-1 h-4 w-4 shrink-0 text-neutral-500" /><a href={`mailto:${CONTACT_EMAIL}`} className="transition hover:text-white">{CONTACT_EMAIL}</a></p>
            <p className="flex items-start gap-3"><Phone className="mt-1 h-4 w-4 shrink-0 text-neutral-500" /><span>Phone: <a href={`tel:${CONTACT_PHONE}`} className="transition hover:text-white">{CONTACT_PHONE}</a><br />Support hours: {SUPPORT_HOURS}</span></p>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-neutral-800 pt-7 sm:flex-row">
        <p className="text-sm text-neutral-500">© {new Date().getFullYear()} Scouteral Private Limited. All rights reserved.</p>
        <a href="https://www.linkedin.com/company/defendit.in/?viewAsMember=true" target="_blank" rel="noopener noreferrer" aria-label="Defendit on LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-900 transition hover:bg-white hover:text-black">
          <Linkedin className="h-4 w-4" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
