import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface SitePageLayoutProps {
  title: string;
  description?: string;
  children: ReactNode;
}

const SitePageLayout = ({ title, description, children }: SitePageLayoutProps) => (
  <div className="min-h-screen bg-black text-white">
    <Navbar />
    <main className="pt-32 pb-24">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <header className="mb-12 space-y-4">
            <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">Defendit · Scoutrl Private Limited</p>
            <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
            {description && <p className="max-w-3xl text-lg leading-relaxed text-neutral-400">{description}</p>}
          </header>
          <div className="space-y-10 text-neutral-300 [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:text-lg [&_h3]:font-semibold [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4">
            {children}
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default SitePageLayout;
