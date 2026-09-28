import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ScrollToTop } from "./ScrollToTop";
import { ToastContainer } from "../common/ToastContainer";
import { SearchModal } from "../travel/SearchModal";
import { MessageCircle, ArrowUp } from "lucide-react";

export const MainLayout: React.FC = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-800">
      <ScrollToTop />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      
      <main className="flex-1">
        <Outlet />
      </main>

      {!isDashboard ? (
        <Footer />
      ) : (
        <footer className="py-6 border-t border-slate-200 bg-white text-center text-xs text-slate-400">
          © {new Date().getFullYear()} WanderLuxe Expeditions. Secure Traveler Portal.
        </footer>
      )}
      <ToastContainer />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Floating WhatsApp Action Button */}
      <a
        href="https://wa.me/94771234567?text=Hello%20WanderLuxe%2C%20I%20would%20like%20to%20inquire%20about%20a%20tour"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with our travel concierge on WhatsApp"
        className="fixed bottom-6 left-6 z-40 w-13 h-13 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-soft-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-emerald-600 min-h-[48px] min-w-[48px]"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-white hover:bg-slate-50 text-slate-700 shadow-soft-md border border-slate-200 flex items-center justify-center hover:scale-105 active:scale-95 transition-all min-h-[44px] min-w-[44px]"
        >
          <ArrowUp className="w-5 h-5 text-[#0F766E]" />
        </button>
      )}
    </div>
  );
};
