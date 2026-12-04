import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  ArrowUpRight,
  Menu,
  X,
  MessageSquare,
  ChevronDown,
  ExternalLink,
} from "lucide-react";
import { HUE_PIE_CONTACT } from "@/lib/contact-config";
import { VERTICAL_LINKS } from "@/lib/ecosystem-config";

interface SiteHeaderProps {
  onOpenConsultation?: (service?: string) => void;
  activePage?: "home" | "about";
}

export function SiteHeader({ onOpenConsultation, activePage }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const pathname = location?.pathname || "";
  const current = activePage || (pathname === "/about" ? "about" : "home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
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
            : "bg-[#664465]/85 backdrop-blur-sm py-3.5 border-b border-transparent"
        }`}
        style={{ color: "#FFFFFF" }}
        role="banner"
      >
        <div className="section-wrap flex items-center justify-between w-full gap-4">
          {/* Brand Logo */}
          <Link
            to="/"
            className="site-nav-link wordmark group flex flex-col items-start shrink-0"
            aria-label="Hue & Pie - home"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span
              className="font-serif text-2xl sm:text-[28px] font-normal tracking-tight text-[#FFFDE8] group-hover:text-[#C9A97A] transition-colors leading-none"
              style={{ color: "#FFFDE8", WebkitTextFillColor: "#FFFDE8" }}
            >
              Hue &amp; Pie
            </span>
            <span
              className="text-[10px] tracking-[0.16em] uppercase text-[#C9A97A] font-medium mt-1"
              style={{ color: "#C9A97A", WebkitTextFillColor: "#C9A97A" }}
            >
              Interiors, Your Way.
            </span>
          </Link>

          {/* Center Navigation Links (Desktop) - Old Menus + Services 4-Option Dropdown */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Primary Navigation"
            style={{ color: "#FFFFFF" }}
          >
            <Link
              to="/"
              className={`site-nav-link text-sm tracking-wide transition-colors py-1 ${
                current === "home"
                  ? "font-bold relative after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-[2px] after:bg-white after:rounded-full"
                  : "font-medium"
              }`}
            >
              <span className="site-nav-text">Home</span>
            </Link>

            {/* Services Dropdown (4 Studio Options) */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-sm tracking-wide font-medium py-1 text-white hover:text-[#FFFDE8] transition-colors cursor-pointer"
                style={{ color: "#FFFFFF", WebkitTextFillColor: "#FFFFFF" }}
              >
                <span>Services</span>
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                />
              </button>

              {servicesOpen && (
                <div
                  className="absolute left-0 top-full mt-3.5 w-80 rounded-[22px] bg-[#FFFDE8] text-[#2B2230] border border-[#E3D9C6] shadow-2xl p-2.5 z-50"
                  style={{ boxShadow: "0 24px 48px -12px rgba(43, 34, 48, 0.28)" }}
                  role="menu"
                >
                  {VERTICAL_LINKS.map((studio) => (
                    <a
                      key={studio.id}
                      href={studio.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setServicesOpen(false)}
                      className="services-dropdown-link flex items-start justify-between gap-2 px-3 py-2.5 rounded-[14px] hover:bg-[#EFE6EE] transition-colors group"
                    >
                      <div>
                        <span
                          className="font-serif text-sm font-semibold block group-hover:text-[#664465]"
                          style={{ color: "#2B2230", WebkitTextFillColor: "#2B2230" }}
                        >
                          {studio.title}
                        </span>
                        <span
                          className="text-[11px] block leading-snug mt-0.5"
                          style={{ color: "#6B5F6B", WebkitTextFillColor: "#6B5F6B" }}
                        >
                          {studio.shortLabel}
                        </span>
                      </div>
                      <ExternalLink
                        size={14}
                        className="text-[#664465] shrink-0 mt-1 opacity-75 group-hover:opacity-100"
                      />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/#projects"
              className="site-nav-link text-sm tracking-wide font-medium transition-colors py-1"
            >
              <span className="site-nav-text">Selected Works</span>
            </a>

            <Link
              to="/about"
              className={`site-nav-link text-sm tracking-wide transition-colors py-1 ${
                current === "about"
                  ? "font-bold relative after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-[2px] after:bg-white after:rounded-full"
                  : "font-medium"
              }`}
            >
              <span className="site-nav-text">The Practice</span>
            </Link>

            <a
              href="/#estimate"
              className="site-nav-link text-sm tracking-wide font-medium transition-colors py-1"
            >
              <span className="site-nav-text">Price Calculator</span>
            </a>
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href={HUE_PIE_CONTACT.telHref}
              className="site-nav-link hidden md:inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 transition-all text-xs font-medium tracking-wide text-white"
            >
              <Phone className="w-3.5 h-3.5 text-[#C59B4E]" />
              <span className="site-nav-text">{HUE_PIE_CONTACT.phoneDisplay}</span>
            </a>

            <button
              type="button"
              className="hidden sm:inline-flex btn-gold-cta px-4 sm:px-5 py-2.5 text-xs sm:text-sm whitespace-nowrap shadow-md hover:shadow-xl transition-all"
              onClick={handleCtaClick}
            >
              <span>Get Free Quote</span>
              <ArrowUpRight size={15} className="shrink-0" />
            </button>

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

            {/* Nav Links + Services */}
            <div className="py-5 flex flex-col gap-5">
              <nav className="flex flex-col gap-2">
                {[
                  { label: "Home", href: "/" },
                  { label: "Selected Works", href: "/#projects" },
                  { label: "The Practice", href: "/about" },
                  { label: "Price Calculator", href: "/#estimate" },
                ].map((link, idx) => (
                  <motion.a
                    key={link.label}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: 0.03 + idx * 0.025 }}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif text-xl transition-colors flex items-center justify-between group py-2 border-b border-white/10"
                    style={{ color: "#FFFFFF", WebkitTextFillColor: "#FFFFFF" }}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={17} />
                  </motion.a>
                ))}
              </nav>

              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9A97A] block mb-2.5">
                  Services
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {VERTICAL_LINKS.map((studio) => (
                    <a
                      key={studio.id}
                      href={studio.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between px-4 py-3 rounded-2xl bg-white/10 border border-white/15 hover:bg-white/15 text-sm font-medium text-white"
                      style={{ color: "#FFFFFF", WebkitTextFillColor: "#FFFFFF" }}
                    >
                      <span>{studio.title}</span>
                      <ExternalLink size={14} className="text-[#C9A97A]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Drawer Bottom Actions */}
            <div className="pt-4 border-t border-[#FFFDE8]/15 flex flex-col gap-3">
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
                  href={HUE_PIE_CONTACT.telHref}
                  className="flex items-center justify-center gap-2 py-3 px-3 rounded-full border border-[#FFFDE8]/25 bg-[#FFFDE8]/10 text-[#FFFDE8] text-xs font-medium hover:bg-[#FFFDE8]/20 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Phone className="w-4 h-4 text-[#C9A97A]" />
                  <span>Call Us</span>
                </a>

                <a
                  href={HUE_PIE_CONTACT.whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-3 rounded-full border border-[#25D366]/40 bg-[#25D366]/15 text-[#FFFDE8] text-xs font-medium hover:bg-[#25D366]/25 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <MessageSquare className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
