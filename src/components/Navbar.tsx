import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import defenditLogo from "@/assets/defendit-logo.png";

const links = [
  { name: "Platform", href: "/platform" },
  { name: "Security Services", href: "/services" },
  { name: "How It Works", href: "/how-it-works" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${scrolled || isOpen ? "border-b border-neutral-800 bg-neutral-950/90 shadow-lg backdrop-blur-xl" : "bg-transparent"}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <NavLink to="/" className="flex items-center" aria-label="Defendit home">
            <img src={defenditLogo} alt="Defendit" className="h-14 w-auto opacity-95 transition hover:opacity-100 md:h-20" />
          </NavLink>

          <div className="hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <NavLink key={link.href} to={link.href} className={({ isActive }) => `relative text-sm tracking-wide transition ${isActive ? "text-white" : "text-neutral-400 hover:text-white"}`}>
                {({ isActive }) => <>{link.name}{isActive && <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-white" />}</>}
              </NavLink>
            ))}
          </div>

          <div className="hidden lg:block">
            <NavLink to="/pricing" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200">Request a Quote</NavLink>
          </div>

          <button type="button" className="text-white lg:hidden" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isOpen && (
          <div className="space-y-4 rounded-2xl border border-neutral-800 bg-neutral-950 p-6 lg:hidden">
            {links.map((link) => <NavLink key={link.href} to={link.href} onClick={() => setIsOpen(false)} className={({ isActive }) => `block text-base transition ${isActive ? "text-white" : "text-neutral-400 hover:text-white"}`}>{link.name}</NavLink>)}
            <NavLink to="/pricing" onClick={() => setIsOpen(false)} className="block rounded-full bg-white px-5 py-3 text-center font-semibold text-black">Pricing / Request a Quote</NavLink>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
