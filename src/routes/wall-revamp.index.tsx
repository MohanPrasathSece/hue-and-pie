import { useState, useEffect, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Eye,
  Filter,
  Phone,
  Sparkles,
  Star,
  X,
} from "lucide-react";

import {
  designs,
  rooms,
  themes,
  materialCategories,
  materials,
  process as wallProcess,
  type WallDesign,
  type Material,
} from "@/lib/wall-data";

import wallHeroImg from "@/assets/wall-hero.jpg";
import { ConsultationDialog } from "@/components/ConsultationDialog";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/wall-revamp/")({
  component: WallRevampPage,
  head: () => ({
    meta: [
      { title: "Wall Revamp & Architectural Paneling | Hue & Pie Interiors" },
      {
        name: "description",
        content:
          "Transform any wall in 1–3 days. Bespoke acoustic timber fluting, PVD gold inlays, luxury wallpapers, and Italian microcement with dustless installation across Bangalore, Mumbai, and Hyderabad.",
      },
      { property: "og:title", content: "Wall Revamp Studio | Hue & Pie" },
      {
        property: "og:description",
        content:
          "Zero-dust, 1–3 day architectural wall transformations. Factory pre-finished acoustic panels, fluted timber, and luxury textures.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
});

function WallRevampPage() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Filters
  const [selectedRoom, setSelectedRoom] = useState("all");
  const [selectedTheme, setSelectedTheme] = useState("all");

  // Consultation Dialog state
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationService, setConsultationService] = useState("Wall Revamp & Paneling");

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenConsultation = (serviceName = "Wall Revamp & Paneling") => {
    setConsultationService(serviceName);
    setConsultationOpen(true);
  };

  // Filtered designs
  const filteredDesigns = useMemo(() => {
    return designs.filter((item) => {
      const matchRoom = selectedRoom === "all" || item.roomSlug === selectedRoom;
      const matchTheme = selectedTheme === "all" || item.themeSlug === selectedTheme;
      return matchRoom && matchTheme;
    });
  }, [selectedRoom, selectedTheme]);

  return (
    <main className="bg-[#FFFDE8] text-[#2B2230] min-h-screen selection:bg-[#664465] selection:text-[#FFFDE8] font-sans antialiased text-base">
      {/* Unified Site Header */}
      <SiteHeader
        activePage="wall-revamp"
        onOpenConsultation={() => handleOpenConsultation("Wall Revamp Consultation")}
      />

      {/* =========================================================================
          HERO SECTION: WALL REVAMP & ARCHITECTURAL PANELING (CLEAN NORMAL BG)
          ========================================================================= */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 bg-[#664465] text-[#FFFDE8] overflow-hidden">
        <div className="section-wrap relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#C9A97A]/40 mb-5">
                <Sparkles className="w-3.5 h-3.5 text-[#C9A97A]" />
                <span className="text-xs uppercase tracking-[0.16em] font-semibold text-[#C9A97A]">
                  Hue &amp; Pie Wall Revamp Studio
                </span>
              </div>

              <h1
                className="font-serif font-normal text-[#FFFDE8] leading-[1.12] tracking-tight mb-5"
                style={{ fontSize: "clamp(34px, 5.2vw, 64px)" }}
              >
                Transform Any Wall in <br />
                <em className="text-[#C9A97A] italic">1 to 3 Days.</em>
              </h1>

              <p
                className="text-[#FFFDE8]/85 leading-relaxed mb-8 max-w-xl font-light"
                style={{ fontSize: "clamp(15px, 1.2vw, 18px)" }}
              >
                Bespoke architectural wall design without the disruption of a full renovation.
                Acoustic fluted timber, PVD gold inlays, luxury textured plasters, and hidden-joint
                curved arches — pre-fabricated in our factory for zero-dust home installation.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 mb-10">
                <button
                  type="button"
                  onClick={() => handleOpenConsultation("Wall Revamp Assessment")}
                 
                  className="btn-gold-cta px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-bold shadow-lg hover:shadow-xl w-auto"
                >
                  <span>Book Free Wall Assessment</span>
                  <ArrowUpRight size={16} color="#FFFFFF" className="shrink-0" />
                </button>

                <a
                  href="#designs"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("designs")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/60 bg-white/10 backdrop-blur-sm !text-white font-semibold text-sm hover:bg-white/20 transition-all cursor-pointer shadow-sm hover:shadow-md w-auto"
                >
                  <span>Explore 50+ Concepts</span>
                  <ArrowRight size={15} color="#FFFFFF" className="shrink-0" />
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[#FFFDE8]/15">
                {[
                  { num: "500+", label: "Walls Revamped" },
                  { num: "1-3 Days", label: "Clean Handover" },
                  { num: "Zero Dust", label: "Factory Built" },
                  { num: "2-Year", label: "Craft Warranty" },
                ].map((st, i) => (
                  <div key={i}>
                    <span className="font-serif text-2xl sm:text-3xl font-medium text-[#C9A97A] block">
                      {st.num}
                    </span>
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#FFFDE8]/75 block mt-0.5">
                      {st.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Visual Card - Clean image with NO text overlay */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-[28px] overflow-hidden shadow-2xl border border-white/20 bg-white group flex flex-col">
                <Link
                  to="/wall-revamp/$slug"
                  params={{ slug: "cloud-wood" }}
                  className="relative h-[280px] sm:h-[320px] w-full overflow-hidden block cursor-pointer"
                >
                  <img
                    src={wallHeroImg}
                    alt="Architectural wall panelling with fluted timber and ambient cove lighting"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </Link>
                <div className="p-6 sm:p-7 bg-[#FFFDE8] text-[#2B2230] flex-1 flex flex-col justify-between">
                  <div>
                    <Link
                      to="/wall-revamp/$slug"
                      params={{ slug: "cloud-wood" }}
                      className="font-serif text-2xl font-normal text-[#2B2230] hover:text-[#664465] transition-colors mb-1.5 block cursor-pointer"
                    >
                      Cloud Wood Living Wall
                    </Link>
                    <p className="text-xs sm:text-sm text-[#6B5F6B] mb-4 leading-relaxed">
                      Engineered teak slats with plum feature backdrop and integrated warm LED cove.
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-[#E3D9C6]/60">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#6B5F6B] tracking-wider block">Estimated Cost</span>
                      <span className="font-serif text-2xl font-medium text-[#2B2230]">₹1,20,000</span>
                    </div>
                    <Link
                      to="/wall-revamp/$slug"
                      params={{ slug: "cloud-wood" }}
                      className="btn-gold-cta px-4 sm:px-5 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <span>View Wall</span>
                      <ArrowUpRight size={14} className="shrink-0" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 02: BROWSE BY ROOM (MOBILE SIDE-SCROLLING & LAPTOP 3-COL GRID)
          ========================================================================= */}
      <section id="rooms" className="py-20 sm:py-28 bg-[#FFFDE8] text-[#2B2230]">
        <div className="section-wrap">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
            <h2 className="section-title text-[#2B2230] mb-2">Explore by Room</h2>
            <p className="text-base sm:text-lg text-[#6B5F6B]">
              Every room has a specific spatial purpose. Select your space to view purpose-built paneling, acoustic timber, and focal surfaces.
            </p>
            <span className="md:hidden text-xs text-[#664465] font-semibold block mt-3">
              ← Swipe sideways to browse rooms →
            </span>
          </div>

          {/* Mobile: Horizontal Side-Scrolling Carousel / Desktop: Spacious 3-Col Grid */}
          <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 gap-4 px-1 -mx-1 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 lg:gap-8 md:overflow-visible md:pb-0">
            {rooms.map((room) => {
              return (
                <Link
                  key={room.slug}
                  to="/wall-revamp/$slug"
                  params={{ slug: room.slug }}
                  className="shrink-0 w-[84vw] max-w-[340px] snap-center md:w-auto md:max-w-none group rounded-[28px] overflow-hidden border border-[#E3D9C6] hover:border-[#664465] bg-white shadow-xs hover:shadow-2xl text-left transition-all duration-300 flex flex-col justify-between cursor-pointer"
                >
                  {/* Clean High-Res Image - NO text over image */}
                  <div className="relative h-56 sm:h-64 lg:h-72 w-full overflow-hidden bg-[#F3ECDD]">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  {/* All Information Cleanly Placed BELOW the Image */}
                  <div className="p-6 sm:p-7 bg-white flex-1 flex flex-col justify-between">
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#664465]">
                          Wall Category
                        </span>
                        <span className="text-xs font-semibold text-[#664465]">
                          {room.priceRange}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl font-normal text-[#2B2230] group-hover:text-[#664465] transition-colors mb-2 leading-snug">
                        {room.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#6B5F6B] leading-relaxed">
                        {room.note}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E3D9C6]/60 flex items-center justify-between">
                      <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#2B2230] group-hover:text-[#664465] transition-colors">
                        Explore {room.name}
                      </span>
                      <div className="w-8 h-8 rounded-full flex items-center justify-center transition-all bg-[#F3ECDD] text-[#2B2230] group-hover:bg-[#664465] group-hover:text-[#FFFDE8]">
                        <ArrowUpRight size={15} />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 03: SIGNATURE ARCHITECTURAL CONCEPTS (MATCHING HOME PAGE CARDS)
          ========================================================================= */}
      <section id="designs" className="py-20 sm:py-28 bg-[#F3ECDD]/50 border-y border-[#E3D9C6]">
        <div className="section-wrap">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <h2 className="section-title text-[#2B2230] mb-2">Signature Wall Designs</h2>
            <p className="text-base sm:text-lg text-[#6B5F6B]">
              Transparent pricing, itemized material lists, and factory precision for clean 1–3 day installation.
            </p>
          </div>

          {/* Theme Filter Pills (Matching Home Page Filter Tabs) */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            <button
              type="button"
              onClick={() => setSelectedTheme("all")}
              className={`tab-pill ${selectedTheme === "all" ? "tab-pill-active" : ""}`}
            >
              All Styles
            </button>
            {themes.map((theme) => {
              const active = selectedTheme === theme.slug;
              return (
                <button
                  key={theme.slug}
                  type="button"
                  onClick={() => setSelectedTheme(active ? "all" : theme.slug)}
                  className={`tab-pill ${active ? "tab-pill-active" : ""}`}
                >
                  {theme.name}
                </button>
              );
            })}
          </div>

          {/* Active Filter Clear Bar */}
          {(selectedRoom !== "all" || selectedTheme !== "all") && (
            <div className="flex items-center justify-between pb-6 mb-8 border-b border-[#E3D9C6]">
              <div className="flex items-center gap-2 text-sm text-[#6B5F6B]">
                <Filter className="w-4 h-4 text-[#664465]" />
                <span>Active filters:</span>
                {selectedRoom !== "all" && (
                  <span className="font-semibold text-[#664465]">
                    Room: {rooms.find((r) => r.slug === selectedRoom)?.name}
                  </span>
                )}
                {selectedTheme !== "all" && (
                  <span className="font-semibold text-[#664465]">
                    Style: {themes.find((t) => t.slug === selectedTheme)?.name}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedRoom("all");
                  setSelectedTheme("all");
                }}
                className="text-xs text-[#664465] hover:underline font-semibold cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}

          {/* Catalog Grid - Mobile Side-Scrolling & Desktop 3-Col Grid */}
          <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory pb-5 gap-5 px-1 -mx-1 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 md:overflow-visible md:pb-0">
            {filteredDesigns.map((design) => (
              <motion.div
                key={design.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="shrink-0 w-[86vw] max-w-[360px] snap-center md:w-auto md:max-w-none rounded-[28px] overflow-hidden bg-white border border-[#E3D9C6] shadow-xs hover:shadow-2xl hover:border-[#664465] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Image container - Clean luxury visual linking to wall detail page */}
                  <Link
                    to="/wall-revamp/$slug"
                    params={{ slug: design.slug }}
                    className="block relative h-72 sm:h-80 lg:h-[340px] w-full overflow-hidden cursor-pointer bg-[#F3ECDD]"
                  >
                    <img
                      src={design.image}
                      alt={design.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B2230]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-5">
                      <span className="px-4 py-2 rounded-full bg-white/95 text-[#2B2230] text-xs font-semibold flex items-center gap-1.5 shadow-md">
                        <Eye size={14} />
                        <span>View Individual Page</span>
                      </span>
                    </div>
                  </Link>

                  {/* Card Content */}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <Link
                        to="/wall-revamp/$slug"
                        params={{ slug: design.slug }}
                        className="font-serif text-2xl sm:text-[26px] font-normal text-[#2B2230] hover:text-[#664465] transition-colors"
                      >
                        {design.name}
                      </Link>
                      <span className="text-xs font-semibold text-[#664465] shrink-0">
                        {design.turnaround}
                      </span>
                    </div>

                    <p className="text-sm text-[#6B5F6B] leading-relaxed mb-4 line-clamp-2">
                      {design.summary}
                    </p>

                    <p className="text-xs text-[#2B2230]/80 font-medium">
                      Designed for: <span className="text-[#664465] font-semibold">{design.room}</span> &bull; {design.theme}
                    </p>
                  </div>
                </div>

                {/* Pricing & CTA */}
                <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[#E3D9C6]/60 flex items-center justify-between">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#6B5F6B] font-medium block">
                      Estimated Cost
                    </span>
                    <span className="font-serif text-2xl font-medium text-[#2B2230]">
                      {design.price}
                    </span>
                  </div>

                  <Link
                    to="/wall-revamp/$slug"
                    params={{ slug: design.slug }}
                    className="btn-gold-cta px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold shadow-md hover:shadow-lg inline-flex items-center gap-2"
                  >
                    <span>View Wall Page</span>
                    <ArrowRight size={15} color="#FFFFFF" className="shrink-0" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 04: ARCHITECTURAL MATERIALS & TEXTURES
          ========================================================================= */}
      <section id="materials" className="py-20 sm:py-28 bg-[#FFFDE8] text-[#2B2230]">
        <div className="section-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12 sm:mb-16">
            <div className="lg:col-span-7">
              <h2 className="section-title text-[#2B2230] mb-2">Tactile Materials &amp; Textures</h2>
              <p className="text-base sm:text-lg text-[#6B5F6B] leading-relaxed">
                From natural European oak veneers to PVD-coated champagne brass inlays and acoustic felt slats.
                We bring physical material kits directly to your site consultation.
              </p>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <button
                type="button"
                onClick={() => handleOpenConsultation("Sample Kit Request")}
               
                className="btn-gold-cta px-6 py-3 text-sm font-bold shadow-md hover:shadow-lg"
              >
                <span>Request At-Home Sample Box</span>
                <ArrowUpRight size={15} color="#FFFFFF" className="shrink-0" />
              </button>
            </div>
          </div>

          {/* Categories Grid - Mobile Side-Scrolling & Desktop 3-Col Grid */}
          <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 gap-4 px-1 -mx-1 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-8 sm:overflow-visible sm:pb-0 mb-14">
            {materialCategories.map((cat) => (
              <div
                key={cat.slug}
                className="shrink-0 w-[80vw] max-w-[320px] snap-center sm:w-auto sm:max-w-none rounded-[28px] p-6 sm:p-7 bg-white border border-[#E3D9C6] flex gap-5 items-center hover:shadow-xl hover:border-[#664465] transition-all"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 bg-[#F3ECDD]">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-normal text-[#2B2230] mb-1">{cat.name}</h4>
                  <p className="text-xs sm:text-sm text-[#6B5F6B] mb-2 leading-relaxed">{cat.subtitle}</p>
                  <span className="text-xs font-semibold text-[#664465]">
                    {cat.priceRange} &bull; {cat.count} Finishes
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Curated Material Swatches Showcase */}
          <div className="pt-8 border-t border-[#E3D9C6]/60">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#664465] block mb-1">
                  Physical Samples Available
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#2B2230]">
                  Architectural Swatch Finishes
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#6B5F6B] max-w-md">
                Certified IS:710 Marine Grade backings, VOC-free plasters, and titanium PVD brass from our certified manufacturing partners.
              </p>
            </div>

            <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 gap-4 px-1 -mx-1 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 sm:overflow-visible sm:pb-0">
              {materials.map((m) => (
                <div
                  key={m.slug}
                  className="shrink-0 w-[78vw] max-w-[280px] snap-center sm:w-auto sm:max-w-none rounded-[24px] overflow-hidden bg-white border border-[#E3D9C6] hover:border-[#664465] hover:shadow-xl transition-all flex flex-col justify-between group"
                >
                  <div>
                    {/* Swatch Image */}
                    <div className="relative h-44 w-full overflow-hidden bg-[#F3ECDD]">
                      <img
                        src={m.image}
                        alt={m.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#2B2230] text-[10px] font-bold tracking-wider uppercase">
                        {m.code}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="p-5">
                      <span className="text-[11px] font-semibold text-[#664465] block mb-1">
                        {m.category}
                      </span>
                      <h4 className="font-serif text-lg font-medium text-[#2B2230] mb-1.5 leading-snug">
                        {m.name}
                      </h4>
                      <p className="text-xs text-[#6B5F6B] mb-3 line-clamp-2">
                        {m.finish}
                      </p>
                      <div className="text-[11px] text-[#6B5F6B] space-y-1">
                        <p><strong>Thickness:</strong> {m.thickness}</p>
                        <p><strong>Brand:</strong> {m.brand}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 pt-3 border-t border-[#E3D9C6]/60 flex items-center justify-between bg-[#FFFDE8]/50">
                    <div>
                      <span className="text-[10px] uppercase text-[#6B5F6B] font-medium block">
                        Rate
                      </span>
                      <span className="font-serif text-base font-medium text-[#2B2230]">
                        {m.price}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleOpenConsultation(`Swatch Request: ${m.name}`)}
                      className="text-xs font-semibold text-[#664465] hover:text-[#4F3150] transition-colors"
                    >
                      Request Sample &rarr;
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 05: 4-STAGE DUSTLESS EXECUTION (CLEAN PROCESS CARDS)
          ========================================================================= */}
      <section id="process" className="py-20 sm:py-28 bg-[#664465] text-[#FFFDE8]">
        <div className="section-wrap">
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#FFFDE8] mb-3">
              How We Complete Your Wall in 3 Days
            </h2>
            <p className="text-base text-[#FFFDE8]/80 leading-relaxed">
              Zero sawing in your living room. We manufacture panels to millimeter tolerances in our factory.
            </p>
          </div>

          {/* Process Steps - Mobile Straight Down Stack (grid-cols-1) & Desktop 4-Col Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {wallProcess.map((p) => (
              <div
                key={p.step}
                className="w-full rounded-[24px] p-7 bg-white/5 border border-white/10 hover:border-[#C9A97A]/50 transition-colors"
              >
                <span className="font-serif text-3xl text-[#C9A97A] font-medium block mb-3">
                  {p.step}
                </span>
                <h3 className="font-sans font-bold text-lg text-[#FFFDE8] mb-2">{p.title}</h3>
                <p className="text-sm text-[#FFFDE8]/80 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 06: IN-HOME WALL ASSESSMENT & CALL TO ACTION
          ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FFFDE8] text-[#2B2230]">
        <div className="section-wrap max-w-4xl mx-auto">
          {/* Centralized CTA Card */}
          <div className="rounded-[32px] p-8 sm:p-14 bg-[#664465] text-[#FFFDE8] text-center shadow-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#FFFDE8] mb-4">
              Schedule Your Free In-Home Wall Assessment
            </h2>
            <p className="text-base text-[#FFFDE8]/85 max-w-xl mx-auto mb-8 leading-relaxed">
              Our spatial designer visits with physical wood swatches, laser measurement tools, and 3D catalog.
              Available in Bangalore, Mumbai, Hyderabad, Delhi &amp; Pune.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => handleOpenConsultation("Wall Revamp Assessment")}
                className="btn-gold-cta px-8 py-3.5 text-sm font-bold shadow-lg w-full sm:w-auto"
              >
                <span>Get Free Wall Quote &amp; 3D Plan</span>
                <ArrowUpRight size={16} className="shrink-0" />
              </button>

              <a
                href="tel:+919845012345"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#FFFDE8]/40 bg-white/10 text-[#FFFDE8] font-semibold text-sm hover:bg-white/20 transition-all cursor-pointer w-full sm:w-auto"
              >
                <Phone className="w-4 h-4 text-[#C59B4E]" />
                <span>Call: +91 98450 12345</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Shared Site Footer */}
      <SiteFooter />

      {/* Floating Scroll-to-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#664465] text-[#FFFDE8] shadow-xl flex items-center justify-center hover:bg-[#2B2230] transition-colors cursor-pointer border border-[#FFFDE8]/20"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Consultation Dialog */}
      <ConsultationDialog
        open={consultationOpen}
        onOpenChange={setConsultationOpen}
        defaultService={consultationService}
      />
    </main>
  );
}
