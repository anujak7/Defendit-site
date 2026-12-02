import { ArrowRight, Building2, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-defendit-new.png";

const HeroSection = () => (
  <section className="relative overflow-hidden bg-black pb-20 pt-32 sm:pt-36">
    <div className="absolute inset-0 bg-gradient-to-l from-neutral-900/80 via-neutral-950/30 to-black" />
    <div className="container relative z-10 mx-auto grid items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
      <div className="space-y-8 text-center lg:text-left">
        <p className="inline-flex rounded-full border border-neutral-700 bg-neutral-900/80 px-4 py-2 text-sm text-neutral-300">Two security business lines · One brand</p>
        <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
          Security technology and services for businesses
        </h1>
        <p className="mx-auto max-w-xl text-lg leading-relaxed text-neutral-400 lg:mx-0">
          Defendit by Scouteral Private Limited offers security management software and digital solutions for businesses and security agencies, alongside requests for professional security services.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
          <Link to="/platform" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-black transition hover:bg-neutral-200">Explore the platform <Building2 className="h-4 w-4" /></Link>
          <Link to="/services" className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-700 px-7 py-4 font-semibold text-white transition hover:border-neutral-400">Professional services <Shield className="h-4 w-4" /></Link>
        </div>
        <Link to="/pricing" className="inline-flex items-center gap-2 text-sm text-neutral-400 underline underline-offset-4 transition hover:text-white">Pricing and request a quote <ArrowRight className="h-4 w-4" /></Link>
      </div>
      <div className="hidden lg:block">
        <img src={heroImage} alt="Security services and technology represented by Defendit" className="ml-auto w-full max-w-2xl rounded-2xl shadow-2xl" />
      </div>
    </div>
  </section>
);

export default HeroSection;
