import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Services from "./pages/Services";
import HowItWorks from "./pages/HowItWorks";
import Trust from "./pages/Trust";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Platform from "./pages/Platform";
import Pricing from "./pages/Pricing";
import RefundPolicy from "./pages/RefundPolicy";
import DigitalServiceDelivery from "./pages/DigitalServiceDelivery";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/services" element={<Services />} />
          <Route path="/professional-security-services" element={<Services />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/saas-solutions" element={<Platform />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/request-quote" element={<Pricing />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/trust" element={<Trust />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/refund-cancellation" element={<RefundPolicy />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/digital-service-delivery" element={<DigitalServiceDelivery />} />
          <Route path="/shipping-policy" element={<DigitalServiceDelivery />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>

      {/* ✅ VERCEL WEB ANALYTICS */}
      <Analytics />

    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
