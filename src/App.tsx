import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import SmoothScrollProvider from "./providers/SmoothScrollProvider";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import OurStory from "./pages/OurStory";
import OurPhilosophy from "./pages/OurPhilosophy";
import TheExperience from "./pages/TheExperience";
import TheCraft from "./pages/TheCraft";
import Categories from "./pages/Categories";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ShippingPolicy from "./pages/ShippingPolicy";
import ReturnPolicy from "./pages/ReturnPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import ProductDetail from "./pages/ProductDetail";
import NotFound from "./pages/NotFound";
import ScrollToTopOnNavigate from "./components/ScrollToTopOnNavigate";
import { useCartStore } from "./stores/cartStore";

const queryClient = new QueryClient();

// Component to cleanup cart on app load
const CartCleanup = () => {
  const cleanupLocalVariants = useCartStore(state => state.cleanupLocalVariants);
  
  useEffect(() => {
    // Clean up any local variants from old sessions to ensure unified Shopify checkout
    cleanupLocalVariants();
  }, [cleanupLocalVariants]);
  
  return null;
};

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <AuthProvider>
          <SmoothScrollProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <BrowserRouter>
                <CartCleanup />
                <FloatingWhatsApp />
                <ScrollToTopOnNavigate />
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/our-story" element={<OurStory />} />
                  <Route path="/our-philosophy" element={<OurPhilosophy />} />
                  <Route path="/the-experience" element={<TheExperience />} />
                  <Route path="/the-craft" element={<TheCraft />} />
                  <Route path="/categories" element={<Categories />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/shipping-policy" element={<ShippingPolicy />} />
                  <Route path="/return-policy" element={<ReturnPolicy />} />
                  <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
                  {/* Backward-compat alias */}
                  <Route path="/product/gcc" element={<Navigate to="/product/gcc-signature" replace />} />
                  <Route path="/product/:handle" element={<ProductDetail />} />
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </BrowserRouter>
            </TooltipProvider>
          </SmoothScrollProvider>
        </AuthProvider>
      </LanguageProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
