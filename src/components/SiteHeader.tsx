import { useState, useEffect } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, ArrowUpRight, Menu, X, MessageSquare } from "lucide-react";

interface SiteHeaderProps {
  onOpenConsultation?: (service?: string) => void;
  activePage?: "home" | "wall-revamp" | "about";
}

export function SiteHeader({ onOpenConsultation, activePage }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Determine active page from prop or pathname
  const pathname = location?.pathname || "";
  const current =
    activePage ||
    (pathname === "/wall-revamp"
      ? "wall-revamp"
      : pathname === "/about"
      ? "about"
      : "home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    if (onOpenConsultation) {
      onOpenConsultation();
    } else {
      const estimateEl = document.getElementById("estimate");
      if (estimateEl) {
        estimateEl.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.href = "/#estimate";
      }
    }
  };

  return (
    <>
      <header
        className={`site-header fixed top-0 left-0 right-0 z-50 text-white transition-all duration-300 ${
          scrolled
            ? "bg-[#664465]/95 backdrop-blur-md shadow-lg py-3 border-b border-[#FFFDE8]/10"
            : "bg-[#664465]/80 backdrop-blur-sm py-4 border-b border-transparent"
        }`}
        style={{ color: "#FFFFFF" }}
        role="banner"
      >
        <div className="section-wrap flex items-center justify-between w-full">
          {/* Brand Logo - Typographic Title Case with Tagline */}
          <Link
            to="/"
            className="wordmark group flex flex-col items-start"
            aria-label="Hue & Pie - home"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span
              className="font-serif text-2xl sm:text-[28px] font-normal tracking-tight text-[#FFFDE8] group-hover:text-[#C9A97A] transition-colors leading-none"
              style={{ color: "#FFFDE8" }}
            >
              Hue &amp; Pie
            </span>
            <span
              className="text-[10px] tracking-[0.16em] uppercase text-[#C9A97A] font-medium mt-1"
              style={{ color: "#C9A97A" }}
            >
              Interiors, Your Way.
            </span>
          </Link>

          {/* Center Navigation Links (Desktop) - Pure Crisp White */}
          <nav className="hidden lg:flex items-center gap-8" style={{ color: "#FFFFFF" }}>
            <Link
              to="/"
              className={`site-nav-link text-sm tracking-wide transition-colors py-1 ${
                current === "home"
                  ? "font-bold relative after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-[2px] after:bg-white after:rounded-full"
                  : "font-medium"
              }`}
              style={{ color: "#FFFFFF" }}
            >
              <span className="site-nav-text text-white" style={{ color: "#FFFFFF" }}>
                Home
              </span>
            </Link>

            <Link
              to="/wall-revamp"
              className={`site-nav-link text-sm tracking-wide transition-colors py-1 ${
                current === "wall-revamp"
                  ? "font-bold relative after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-[2px] after:bg-white after:rounded-full"
                  : "font-medium"
              }`}
              style={{ color: "#FFFFFF" }}
            >
              <span className="site-nav-text text-white" style={{ color: "#FFFFFF" }}>
                Wall Revamp
              </span>
            </Link>

            <a
              href="/#projects"
              className="site-nav-link text-sm tracking-wide font-medium transition-colors py-1"
              style={{ color: "#FFFFFF" }}
            >
              <span className="site-nav-text text-white" style={{ color: "#FFFFFF" }}>
                Selected Works
              </span>
            </a>

            <Link
              to="/about"
              className={`site-nav-link text-sm tracking-wide transition-colors py-1 ${
                current === "about"
                  ? "font-bold relative after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-[2px] after:bg-white after:rounded-full"
                  : "font-medium"
              }`}
              style={{ color: "#FFFFFF" }}
            >
              <span className="site-nav-text text-white" style={{ color: "#FFFFFF" }}>
                The Practice
              </span>
            </Link>

            <a
              href="/#estimate"
              className="site-nav-link text-sm tracking-wide font-medium transition-colors py-1"
              style={{ color: "#FFFFFF" }}
            >
              <span className="site-nav-text text-white" style={{ color: "#FFFFFF" }}>
                Price Calculator
              </span>
            </a>
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            {/* Phone link (Desktop) */}
            <a
              href="tel:+919845012345"
              className="hidden md:inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 transition-all text-xs font-medium tracking-wide text-white"
              style={{ color: "#FFFFFF" }}
            >
              <Phone className="w-3.5 h-3.5 text-[#C59B4E]" />
              <span className="site-nav-text text-white" style={{ color: "#FFFFFF" }}>
                +91 98450 12345
              </span>
            </a>

            {/* Free Quote CTA Button - Hidden on Mobile, Shown on Desktop */}
            <button
              type="button"
              className="hidden sm:inline-flex btn-gold-cta px-4 sm:px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap shadow-md hover:shadow-xl transition-all"
              onClick={handleCtaClick}
            >
              <span>Get Free Quote</span>
              <ArrowUpRight size={15} className="shrink-0" />
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="lg:hidden w-10 h-10 rounded-full border border-[#FFFDE8]/30 bg-[#FFFDE8]/10 text-[#FFFDE8] flex items-center justify-center cursor-pointer hover:bg-[#FFFDE8]/20 transition-colors"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="lg:hidden fixed inset-0 z-[100] bg-[#664465] text-[#FFFDE8] flex flex-col justify-between overflow-y-auto px-6 py-6 shadow-2xl"
            style={{ minHeight: "100svh" }}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-5 border-b border-[#FFFDE8]/15">
              <Link
                to="/"
                className="wordmark group flex flex-col items-start"
                aria-label="Hue & Pie - home"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="font-serif text-2xl font-normal tracking-tight text-[#FFFDE8]">
                  Hue &amp; Pie
                </span>
                <span className="text-[10px] tracking-[0.16em] uppercase text-[#C9A97A] font-medium mt-1">
                  Interiors, Your Way.
                </span>
              </Link>

              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileMenuOpen(false)}
                className="w-11 h-11 rounded-full border border-[#FFFDE8]/30 bg-[#FFFDE8]/10 text-[#FFFDE8] hover:bg-[#FFFDE8]/20 flex items-center justify-center cursor-pointer transition-all active:scale-95 shadow-md"
              >
                <X size={22} className="text-[#FFFDE8]" />
              </button>
            </div>

            {/* Nav Links */}
            <div className="py-6 flex flex-col gap-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
                Navigation
              </span>
              <nav className="flex flex-col gap-3">
                {[
                  { label: "Home", href: "/" },
                  { label: "Wall Revamp Studio", href: "/wall-revamp" },
                  { label: "Selected Works", href: "/#projects" },
                  { label: "The Practice", href: "/about" },
                  { label: "Price Calculator", href: "/#estimate" },
                ].map((link, idx) => (
                  <motion.a
                    key={link.label}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: 0.04 + idx * 0.025 }}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif text-2xl transition-colors flex items-center justify-between group py-1.5 border-b border-white/10"
                    style={{ color: "#FFFFFF" }}
                  >
                    <span style={{ color: "#FFFFFF" }}>{link.label}</span>
                    <ArrowUpRight
                      size={18}
                      className="opacity-75 group-hover:opacity-100 transition-opacity"
                      style={{ color: "#FFFFFF" }}
                    />
                  </motion.a>
                ))}
              </nav>
            </div>

            {/* Drawer Bottom Actions */}
            <div className="pt-5 border-t border-[#FFFDE8]/15 flex flex-col gap-3">
              <button
                type="button"
                className="btn-gold-cta w-full py-3.5 text-sm font-bold shadow-lg"
                onClick={handleCtaClick}
              >
                <span>Get Free Quote</span>
                <ArrowUpRight size={16} className="shrink-0" />
              </button>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="tel:+919845012345"
                  className="flex items-center justify-center gap-2 py-3 px-3 rounded-full border border-[#FFFDE8]/25 bg-[#FFFDE8]/10 text-[#FFFDE8] text-xs font-medium hover:bg-[#FFFDE8]/20 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Phone className="w-4 h-4 text-[#C9A97A]" />
                  <span>Call Us</span>
                </a>

                <a
                  href="https://wa.me/919845012345?text=Hi%20Hue%20%26%20Pie%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-3 rounded-full border border-[#25D366]/40 bg-[#25D366]/15 text-[#FFFDE8] text-xs font-medium hover:bg-[#25D366]/25 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <MessageSquare className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="text-center pt-1 text-[11px] text-[#FFFDE8]/60">
                Bangalore &bull; Hyderabad &bull; Mumbai &bull; Pune &bull; Delhi NCR
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
