import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock,
  Home,
  MessageCircle,
  Phone,
  Shield,
  Sparkles,
  Wrench,
  Layers,
  Ruler,
  CheckCircle2,
  Eye,
} from "lucide-react";

import {
  findDesign,
  findRoom,
  getDesignsForRoom,
  designs,
  rooms,
  materials,
  type WallDesign,
} from "@/lib/wall-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ConsultationDialog } from "@/components/ConsultationDialog";

export const Route = createFileRoute("/wall-revamp/$slug")({
  loader: ({ params }) => {
    const design = findDesign(params.slug);
    const room = findRoom(params.slug);
    if (!design && !room) {
      throw notFound();
    }
    return {
      design,
      room,
      type: design ? ("design" as const) : ("room" as const),
    };
  },
  head: ({ loaderData }) => {
    if (loaderData?.type === "design" && loaderData?.design) {
      const design = loaderData.design;
      return {
        meta: [
          { title: `${design.name} | Wall Revamp Studio | Hue & Pie` },
          {
            name: "description",
            content: `${design.summary} Price: ${design.price}. Custom manufactured by Hue & Pie with 1–2 day dustless installation.`,
          },
          { property: "og:title", content: `${design.name} - Hue & Pie Wall Makeovers` },
          { property: "og:description", content: design.summary },
          { property: "og:image", content: design.image },
        ],
      };
    }

    if (loaderData?.type === "room" && loaderData?.room) {
      const room = loaderData.room;
      return {
        meta: [
          { title: `${room.name} Revamp & Paneling | Hue & Pie Interiors` },
          {
            name: "description",
            content: `${room.description} Price range: ${room.priceRange}. 1–3 day dustless installation.`,
          },
          { property: "og:title", content: `${room.name} Wall Revamps | Hue & Pie` },
          { property: "og:description", content: room.description },
          { property: "og:image", content: room.image },
        ],
      };
    }

    return {
      meta: [{ title: "Wall Revamp Studio | Hue & Pie Interiors" }],
    };
  },
  component: WallSlugPage,
  notFoundComponent: WallDesignNotFound,
});

function WallSlugPage() {
  const data = Route.useLoaderData();
  if (data.type === "room" && data.room) {
    return <WallRoomTypePage room={data.room} />;
  }
  if (data.type === "design" && data.design) {
    return <WallDesignPage design={data.design} />;
  }
  return <WallDesignNotFound />;
}

function WallDesignNotFound() {
  return (
    <div className="bg-[#FFFDE8] text-[#2B2230] min-h-screen flex flex-col justify-between font-sans">
      <SiteHeader activePage="wall-revamp" />
      <div className="section-wrap py-32 text-center max-w-lg mx-auto">
        <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#2B2230] mb-4">
          Wall Page Not Found
        </h1>
        <p className="text-base text-[#6B5F6B] mb-8 leading-relaxed">
          The requested wall concept or room category may have been updated or moved.
        </p>
        <Link
          to="/wall-revamp"
          className="btn-gold-cta inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-full"
        >
          <ArrowLeft size={16} />
          <span>Explore All Wall Designs</span>
        </Link>
      </div>
      <SiteFooter />
    </div>
  );
}

// =========================================================================
// VIEW A: DEDICATED WALL TYPE / ROOM PAGE (e.g. /wall-revamp/living-room)
// =========================================================================
function WallRoomTypePage({ room }: { room: (typeof rooms)[number] }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [consultationOpen, setConsultationOpen] = useState(false);

  const gallery = [room.image, ...(room.gallery || [])].filter(
    (img, idx, arr) => arr.indexOf(img) === idx
  );

  const roomDesigns = getDesignsForRoom(room.slug);
  const fallbackDesigns = roomDesigns.length > 0 ? roomDesigns : designs.slice(0, 3);
  const otherRooms = rooms.filter((r) => r.slug !== room.slug);

  return (
    <div className="bg-[#FFFDE8] text-[#2B2230] min-h-screen flex flex-col font-sans antialiased selection:bg-[#664465] selection:text-[#FFFDE8]">
      <SiteHeader
        activePage="wall-revamp"
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      <main className="flex-1 pt-24 sm:pt-28 pb-16">
        {/* Breadcrumb Trail */}
        <div className="section-wrap mb-6 sm:mb-8">
          <nav
            aria-label="Breadcrumbs"
            className="flex items-center flex-wrap gap-2 text-xs sm:text-sm text-[#6B5F6B]"
          >
            <Link
              to="/"
              className="hover:text-[#664465] transition-colors flex items-center gap-1"
            >
              <Home size={13} />
              <span>Home</span>
            </Link>
            <ChevronRight size={13} className="text-[#C9A97A]" />
            <Link
              to="/wall-revamp"
              className="hover:text-[#664465] transition-colors"
            >
              Wall Revamp Studio
            </Link>
            <ChevronRight size={13} className="text-[#C9A97A]" />
            <span className="text-[#2B2230] font-semibold">{room.name}</span>
          </nav>
        </div>

        {/* Hero Section for Wall Type */}
        <section className="section-wrap mb-16 sm:mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Gallery of Images for this Wall Type */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="relative w-full h-[380px] sm:h-[480px] lg:h-[520px] rounded-[28px] overflow-hidden bg-[#F3ECDD] border border-[#E3D9C6] shadow-sm">
                <img
                  src={gallery[activeImageIndex] || room.image}
                  alt={`${room.name} preview`}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2 pointer-events-none">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#664465]/90 backdrop-blur-md text-[#FFFDE8] text-xs font-semibold shadow-md">
                    {room.name} Collection
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#2B2230] text-xs font-semibold shadow-md flex items-center gap-1.5">
                    <Clock size={13} className="text-[#C59B4E]" />
                    <span>{room.turnaround}</span>
                  </span>
                </div>
              </div>

              {/* Thumbnails */}
              {gallery.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
                  {gallery.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                        activeImageIndex === idx
                          ? "border-[#664465] shadow-md scale-102"
                          : "border-[#E3D9C6] opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Guarantees */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-4 rounded-2xl bg-[#F3ECDD]/60 border border-[#E3D9C6] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#664465]/10 text-[#664465] flex items-center justify-center shrink-0">
                    <Wrench size={17} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#2B2230]">Dustless Install</h4>
                    <p className="text-[11px] text-[#6B5F6B]">Built off-site in factory</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F3ECDD]/60 border border-[#E3D9C6] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#664465]/10 text-[#664465] flex items-center justify-center shrink-0">
                    <Shield size={17} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#2B2230]">10-Yr Warranty</h4>
                    <p className="text-[11px] text-[#6B5F6B]">BWR marine ply & anti-warp</p>
                  </div>
                </div>

                <div className="col-span-2 sm:col-span-1 p-4 rounded-2xl bg-[#F3ECDD]/60 border border-[#E3D9C6] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#664465]/10 text-[#664465] flex items-center justify-center shrink-0">
                    <Clock size={17} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#2B2230]">{room.turnaround}</h4>
                    <p className="text-[11px] text-[#6B5F6B]">Fast quiet handover</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Architectural Content & Pricing */}
            <div className="lg:col-span-5 flex flex-col justify-start">
              <span className="text-xs font-bold tracking-wider uppercase text-[#664465] bg-[#664465]/10 px-3.5 py-1 rounded-full w-fit mb-3">
                Architectural Wall Category
              </span>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#2B2230] leading-tight mb-4">
                {room.name}
              </h1>

              <p className="text-base text-[#6B5F6B] leading-relaxed mb-6 font-sans">
                {room.description}
              </p>

              {/* Price Range Card */}
              <div className="p-6 rounded-[24px] bg-[#F3ECDD]/70 border border-[#E3D9C6] mb-6">
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#6B5F6B] font-semibold block">
                      Typical Investment (All-Inclusive)
                    </span>
                    <span className="font-serif text-2xl sm:text-3xl font-medium text-[#2B2230]">
                      {room.priceRange}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-[#664465] bg-[#FFFDE8] px-3 py-1.5 rounded-full border border-[#E3D9C6]">
                    Turnkey Handover
                  </span>
                </div>
                <p className="text-xs text-[#6B5F6B] leading-relaxed">
                  Price estimates cover 3D laser site measurement, factory CNC fabrication, IS:710 BWR marine ply, concealed hardware, ambient LED profiles, and quiet on-site assembly.
                </p>
              </div>

              {/* Engineering Features */}
              <div className="mb-8">
                <h3 className="font-serif text-lg font-medium text-[#2B2230] mb-3">
                  Key Engineering Highlights
                </h3>
                <ul className="space-y-2.5">
                  {room.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="p-3 rounded-2xl bg-white/80 border border-[#E3D9C6] flex items-start gap-3"
                    >
                      <div className="w-5 h-5 rounded-full bg-[#664465]/10 text-[#664465] flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span className="text-xs sm:text-sm text-[#2B2230] leading-snug">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={() => setConsultationOpen(true)}
                  className="btn-gold-cta w-full py-4 text-sm font-bold shadow-lg hover:shadow-2xl transition-all"
                >
                  <span>Book {room.name} Consultation</span>
                  <ArrowUpRight size={17} />
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`https://wa.me/919845012345?text=Hello%2C%20I%20am%20interested%20in%20Hue%20%26%20Pie%20${encodeURIComponent(room.name)}%3A`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 text-[#128C7E] hover:bg-[#25D366]/20 transition-colors text-xs font-semibold"
                  >
                    <MessageCircle size={15} />
                    <span>WhatsApp Quote</span>
                  </a>

                  <a
                    href="tel:+919845012345"
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-[#E3D9C6] bg-white text-[#2B2230] hover:bg-[#F3ECDD] transition-colors text-xs font-semibold"
                  >
                    <Phone size={15} className="text-[#664465]" />
                    <span>+91 98450 12345</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Signature Concepts Crafted for this Room */}
        <section className="py-16 sm:py-20 bg-[#F3ECDD]/40 border-y border-[#E3D9C6] mb-16 sm:mb-24">
          <div className="section-wrap">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#664465] font-bold block mb-1">
                  Ready-to-Install Concepts
                </span>
                <h2 className="section-title text-[#2B2230]">
                  Designs Crafted for {room.name}
                </h2>
              </div>
              <p className="text-sm text-[#6B5F6B] max-w-md">
                Click any wall concept below to review full material breakdowns, high-res photos, and transparent pricing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {fallbackDesigns.map((d) => (
                <div
                  key={d.slug}
                  className="rounded-[28px] overflow-hidden bg-white border border-[#E3D9C6] shadow-xs hover:shadow-xl hover:border-[#664465] transition-all group flex flex-col justify-between"
                >
                  <div>
                    {/* Clean photo without text */}
                    <Link
                      to="/wall-revamp/$slug"
                      params={{ slug: d.slug }}
                      className="block relative h-64 sm:h-72 w-full overflow-hidden bg-[#F3ECDD]"
                    >
                      <img
                        src={d.image}
                        alt={d.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2B2230]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-5">
                        <span className="px-4 py-2 rounded-full bg-white/95 text-[#2B2230] text-xs font-semibold flex items-center gap-1.5 shadow-md">
                          <Eye size={14} />
                          <span>View Wall Page</span>
                        </span>
                      </div>
                    </Link>

                    {/* Content below photo */}
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#664465]">
                          {d.code} &bull; {d.theme}
                        </span>
                        <span className="text-xs font-semibold text-[#664465]">
                          {d.turnaround}
                        </span>
                      </div>
                      <Link
                        to="/wall-revamp/$slug"
                        params={{ slug: d.slug }}
                        className="font-serif text-2xl font-normal text-[#2B2230] hover:text-[#664465] transition-colors block mb-2"
                      >
                        {d.name}
                      </Link>
                      <p className="text-xs sm:text-sm text-[#6B5F6B] line-clamp-2 leading-relaxed">
                        {d.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-[#E3D9C6]/60 flex items-center justify-between bg-[#FFFDE8]/50">
                    <div>
                      <span className="text-[10px] uppercase text-[#6B5F6B] font-semibold block">
                        Estimated Cost
                      </span>
                      <span className="font-serif text-xl font-medium text-[#2B2230]">
                        {d.price}
                      </span>
                    </div>

                    <Link
                      to="/wall-revamp/$slug"
                      params={{ slug: d.slug }}
                      className="btn-gold-cta px-4 py-2 text-xs font-bold rounded-full shadow-md inline-flex items-center gap-1.5"
                    >
                      <span>View Wall</span>
                      <ArrowRight size={13} color="#FFFFFF" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Explore Other Wall Categories */}
        <section className="section-wrap">
          <div className="mb-8">
            <span className="text-xs uppercase tracking-wider text-[#664465] font-bold block mb-1">
              Explore More Rooms
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#2B2230]">
              Other Architectural Wall Types
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {otherRooms.map((r) => (
              <Link
                key={r.slug}
                to="/wall-revamp/$slug"
                params={{ slug: r.slug }}
                className="rounded-2xl p-5 bg-white border border-[#E3D9C6] hover:border-[#664465] hover:shadow-lg transition-all group flex items-center gap-4"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#F3ECDD]">
                  <img src={r.image} alt={r.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif text-lg font-medium text-[#2B2230] group-hover:text-[#664465] transition-colors truncate">
                    {r.name}
                  </h3>
                  <p className="text-xs text-[#6B5F6B] truncate">{r.priceRange}</p>
                </div>
                <ArrowRight size={16} className="text-[#C59B4E] group-hover:translate-x-1 transition-transform shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* Mobile Floating Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#664465]/95 backdrop-blur-md border-t border-[#FFFDE8]/20 px-5 py-3 shadow-2xl flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-[#C9A97A] font-semibold block leading-none">
            {room.turnaround}
          </span>
          <span className="font-serif text-base font-bold text-white leading-tight">
            {room.priceRange}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setConsultationOpen(true)}
          className="btn-gold-cta px-4 py-2.5 text-xs font-bold rounded-full shadow-md"
        >
          <span>Book Consultation</span>
          <ArrowUpRight size={14} />
        </button>
      </div>

      <ConsultationDialog
        open={consultationOpen}
        onOpenChange={setConsultationOpen}
        initialService={`Wall Revamp: ${room.name}`}
      />

      <SiteFooter onOpenConsultation={() => setConsultationOpen(true)} />
    </div>
  );
}

// =========================================================================
// VIEW B: DEDICATED INDIVIDUAL WALL DESIGN PAGE (e.g. /wall-revamp/cloud-wood)
// =========================================================================
function WallDesignPage({ design }: { design: WallDesign }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const gallery = [design.image, ...(design.gallery || [])].filter(
    (img, idx, arr) => arr.indexOf(img) === idx
  );

  const similarDesigns = designs
    .filter(
      (item) =>
        item.slug !== design.slug &&
        (item.roomSlug === design.roomSlug || item.themeSlug === design.themeSlug)
    )
    .slice(0, 3);

  const customizationOptions = [
    {
      id: "cove-lighting",
      label: "Warm 2700K Ambient Cove LED Profile",
      note: "Concealed indirect illumination with flicker-free dimmer driver",
    },
    {
      id: "pvd-gold",
      label: "Grade-304 Titanium PVD Gold Inlay Accents",
      note: "Precision-mitered chamfered brass/gold transition strips",
    },
    {
      id: "acoustic-core",
      label: "High-Density Acoustic Insulation Felt Backer",
      note: "65% sound absorption (NRC 0.85) for quiet rooms and media setups",
    },
    {
      id: "floating-ledge",
      label: "Integrated Floating Display Stone/Oak Ledge",
      note: "Cantilevered concealed-bracket shelf engineered for decor",
    },
  ];

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOpenConsultation = () => {
    setConsultationOpen(true);
  };

  return (
    <div className="bg-[#FFFDE8] text-[#2B2230] min-h-screen flex flex-col font-sans antialiased selection:bg-[#664465] selection:text-[#FFFDE8]">
      <SiteHeader
        activePage="wall-revamp"
        onOpenConsultation={() => handleOpenConsultation()}
      />

      <main className="flex-1 pt-24 sm:pt-28 pb-16">
        {/* Breadcrumb Trail */}
        <div className="section-wrap mb-6 sm:mb-8">
          <nav
            aria-label="Breadcrumbs"
            className="flex items-center flex-wrap gap-2 text-xs sm:text-sm text-[#6B5F6B]"
          >
            <Link
              to="/"
              className="hover:text-[#664465] transition-colors flex items-center gap-1"
            >
              <Home size={13} />
              <span>Home</span>
            </Link>
            <ChevronRight size={13} className="text-[#C9A97A]" />
            <Link
              to="/wall-revamp"
              className="hover:text-[#664465] transition-colors"
            >
              Wall Revamp Studio
            </Link>
            <ChevronRight size={13} className="text-[#C9A97A]" />
            <Link
              to="/wall-revamp/$slug"
              params={{ slug: design.roomSlug }}
              className="text-[#6B5F6B] hover:text-[#664465] font-medium transition-colors"
            >
              {design.room}
            </Link>
            <ChevronRight size={13} className="text-[#C9A97A]" />
            <span className="text-[#2B2230] font-semibold truncate max-w-[200px] sm:max-w-none">
              {design.name}
            </span>
          </nav>
        </div>

        {/* Hero Product Overview */}
        <section className="section-wrap mb-16 sm:mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Gallery of Images */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="relative w-full h-[380px] sm:h-[480px] lg:h-[540px] rounded-[28px] overflow-hidden bg-[#F3ECDD] border border-[#E3D9C6] shadow-sm">
                <img
                  src={gallery[activeImageIndex] || design.image}
                  alt={`${design.name} - View ${activeImageIndex + 1}`}
                  className="w-full h-full object-cover transition-all duration-500"
                />

                <div className="absolute top-4 left-4 flex flex-wrap gap-2 pointer-events-none">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#664465]/90 backdrop-blur-md text-[#FFFDE8] text-xs font-semibold tracking-wide shadow-md">
                    {design.code}
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#2B2230] text-xs font-semibold shadow-md flex items-center gap-1.5">
                    <Clock size={13} className="text-[#C59B4E]" />
                    <span>{design.turnaround}</span>
                  </span>
                </div>
              </div>

              {/* Gallery Thumbnails */}
              {gallery.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
                  {gallery.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                        activeImageIndex === idx
                          ? "border-[#664465] shadow-md scale-102"
                          : "border-[#E3D9C6] opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Guarantees */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-4 rounded-2xl bg-[#F3ECDD]/60 border border-[#E3D9C6] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#664465]/10 text-[#664465] flex items-center justify-center shrink-0">
                    <Wrench size={17} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#2B2230]">Dustless Install</h4>
                    <p className="text-[11px] text-[#6B5F6B]">Built off-site in factory</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F3ECDD]/60 border border-[#E3D9C6] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#664465]/10 text-[#664465] flex items-center justify-center shrink-0">
                    <Shield size={17} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#2B2230]">10-Yr Warranty</h4>
                    <p className="text-[11px] text-[#6B5F6B]">BWR marine ply & anti-warp</p>
                  </div>
                </div>

                <div className="col-span-2 sm:col-span-1 p-4 rounded-2xl bg-[#F3ECDD]/60 border border-[#E3D9C6] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#664465]/10 text-[#664465] flex items-center justify-center shrink-0">
                    <Clock size={17} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#2B2230]">{design.turnaround}</h4>
                    <p className="text-[11px] text-[#6B5F6B]">Quick quiet handover</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Pricing, Specs, and Booking */}
            <div className="lg:col-span-5 flex flex-col justify-start">
              <div className="flex items-center gap-2 mb-3">
                <Link
                  to="/wall-revamp/$slug"
                  params={{ slug: design.roomSlug }}
                  className="text-xs font-bold tracking-wider uppercase text-[#664465] bg-[#664465]/10 px-3 py-1 rounded-full hover:bg-[#664465]/20 transition-colors"
                >
                  {design.room}
                </Link>
                <span className="text-xs font-semibold text-[#6B5F6B] bg-[#F3ECDD] px-3 py-1 rounded-full">
                  {design.theme}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#2B2230] leading-tight mb-4">
                {design.name}
              </h1>

              <p className="text-base text-[#6B5F6B] leading-relaxed mb-6 font-sans">
                {design.summary}
              </p>

              {/* Price Estimate Card */}
              <div className="p-6 rounded-[24px] bg-[#F3ECDD]/70 border border-[#E3D9C6] mb-8">
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#6B5F6B] font-semibold block">
                      Estimated Cost (All-Inclusive)
                    </span>
                    <span className="font-serif text-3xl sm:text-4xl font-normal text-[#2B2230]">
                      {design.price}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-[#664465] bg-[#FFFDE8] px-3 py-1.5 rounded-full border border-[#E3D9C6]">
                    Factory-Direct
                  </span>
                </div>
                <p className="text-xs text-[#6B5F6B] leading-relaxed">
                  {design.priceNote}
                </p>
              </div>

              {/* Customization Options */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-serif text-lg font-medium text-[#2B2230]">
                    Customization Options
                  </h3>
                  <span className="text-xs text-[#6B5F6B]">Select to discuss</span>
                </div>

                <div className="space-y-2.5">
                  {customizationOptions.map((opt) => {
                    const checked = selectedAddons.includes(opt.id);
                    return (
                      <div
                        key={opt.id}
                        onClick={() => toggleAddon(opt.id)}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                          checked
                            ? "bg-[#664465]/10 border-[#664465]"
                            : "bg-white/80 border-[#E3D9C6] hover:border-[#664465]/50"
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                            checked
                              ? "bg-[#664465] text-white"
                              : "border border-[#E3D9C6] bg-white text-transparent"
                          }`}
                        >
                          <Check size={13} strokeWidth={3} />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xs sm:text-sm font-semibold text-[#2B2230]">
                            {opt.label}
                          </h4>
                          <p className="text-[11px] text-[#6B5F6B]">{opt.note}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {selectedAddons.length > 0 && (
                  <p className="text-xs text-[#664465] font-medium mt-2.5 flex items-center gap-1.5">
                    <CheckCircle2 size={13} />
                    <span>
                      {selectedAddons.length} bespoke detail
                      {selectedAddons.length > 1 ? "s" : ""} added to your consultation brief.
                    </span>
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={handleOpenConsultation}
                  className="btn-gold-cta w-full py-4 text-sm font-bold shadow-lg hover:shadow-2xl transition-all"
                >
                  <span>Book Consultation for this Wall</span>
                  <ArrowUpRight size={17} />
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://wa.me/919845012345?text=Hello%2C%20I%20am%20interested%20in%20the%20Hue%20%26%20Pie%20Wall%20Revamp%20concept%3A%20"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 text-[#128C7E] hover:bg-[#25D366]/20 transition-colors text-xs font-semibold"
                  >
                    <MessageCircle size={15} />
                    <span>WhatsApp Quote</span>
                  </a>

                  <a
                    href="tel:+919845012345"
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-[#E3D9C6] bg-white text-[#2B2230] hover:bg-[#F3ECDD] transition-colors text-xs font-semibold"
                  >
                    <Phone size={15} className="text-[#664465]" />
                    <span>+91 98450 12345</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Engineering Specifications */}
        <section className="py-16 sm:py-20 bg-[#F3ECDD]/40 border-y border-[#E3D9C6] mb-16 sm:mb-24">
          <div className="section-wrap">
            <div className="max-w-2xl mb-10">
              <span className="text-xs uppercase tracking-wider text-[#664465] font-bold block mb-1">
                Technical Specifications
              </span>
              <h2 className="section-title text-[#2B2230]">
                Engineered for Longevity &amp; Precision
              </h2>
              <p className="text-sm sm:text-base text-[#6B5F6B]">
                Every component is factory-calibrated under strict ISO-grade tolerances before delivery to your residence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-6 rounded-[24px] bg-[#FFFDE8] border border-[#E3D9C6] shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#664465]/10 text-[#664465] flex items-center justify-center mb-4">
                  <Ruler size={20} />
                </div>
                <h3 className="font-serif text-lg font-medium text-[#2B2230] mb-2">
                  Standard Dimensions
                </h3>
                <p className="text-sm font-semibold text-[#664465] mb-2">
                  {design.specs.dimensions}
                </p>
                <p className="text-xs text-[#6B5F6B] leading-relaxed">
                  Tailored to your exact ceiling height and wall length during the laser site measurement.
                </p>
              </div>

              <div className="p-6 rounded-[24px] bg-[#FFFDE8] border border-[#E3D9C6] shadow-xs md:col-span-2">
                <div className="w-10 h-10 rounded-xl bg-[#664465]/10 text-[#664465] flex items-center justify-center mb-4">
                  <Layers size={20} />
                </div>
                <h3 className="font-serif text-lg font-medium text-[#2B2230] mb-3">
                  Architectural Material Layers
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#2B2230]">
                  {design.specs.materials.map((mat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C59B4E] mt-2 shrink-0" />
                      <span className="text-[#2B2230] leading-snug">{mat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Curated Material Swatches */}
        <section className="section-wrap mb-16 sm:mb-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#664465] font-bold block mb-1">
                Authentic Swatches
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#2B2230]">
                Curated Materials for This Wall
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#6B5F6B] max-w-md">
              Physical material kits for this concept are brought directly to your residence during the site assessment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {materials.slice(0, 3).map((m) => (
              <div
                key={m.slug}
                className="rounded-[24px] overflow-hidden bg-white border border-[#E3D9C6] shadow-xs hover:border-[#664465] hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden bg-[#F3ECDD]">
                    <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#2B2230] text-[10px] font-bold uppercase tracking-wider">
                      {m.code}
                    </span>
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-semibold text-[#664465] block mb-1">
                      {m.category}
                    </span>
                    <h4 className="font-serif text-lg font-medium text-[#2B2230] mb-1 leading-snug">
                      {m.name}
                    </h4>
                    <p className="text-xs text-[#6B5F6B] mb-2">{m.finish}</p>
                    <p className="text-[11px] text-[#6B5F6B]">
                      <strong>Brand:</strong> {m.brand} &bull; {m.thickness}
                    </p>
                  </div>
                </div>
                <div className="p-5 pt-3 border-t border-[#E3D9C6]/60 flex items-center justify-between bg-[#FFFDE8]/50">
                  <span className="text-sm font-serif font-medium text-[#2B2230]">{m.price}</span>
                  <button
                    type="button"
                    onClick={handleOpenConsultation}
                    className="text-xs font-semibold text-[#664465] hover:text-[#4F3150] transition-colors"
                  >
                    Request Sample &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Similar Wall Concepts */}
        {similarDesigns.length > 0 && (
          <section className="section-wrap">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#664465] font-bold block mb-1">
                  More to Explore
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#2B2230]">
                  Similar Wall Concepts
                </h2>
              </div>
              <Link
                to="/wall-revamp"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#664465] hover:text-[#4F3150] transition-colors"
              >
                <span>Browse Entire Studio</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {similarDesigns.map((item) => (
                <Link
                  key={item.slug}
                  to="/wall-revamp/$slug"
                  params={{ slug: item.slug }}
                  className="rounded-[26px] overflow-hidden bg-white border border-[#E3D9C6] shadow-xs hover:shadow-xl hover:border-[#664465] transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-60 w-full overflow-hidden bg-[#F3ECDD]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#664465] block mb-1">
                        {item.room} &bull; {item.theme}
                      </span>
                      <h3 className="font-serif text-xl font-normal text-[#2B2230] group-hover:text-[#664465] transition-colors mb-2">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#6B5F6B] line-clamp-2 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-[#E3D9C6]/60 flex items-center justify-between bg-[#FFFDE8]/50">
                    <div>
                      <span className="text-[10px] uppercase text-[#6B5F6B] font-semibold block">
                        Estimate
                      </span>
                      <span className="font-serif text-lg font-medium text-[#2B2230]">
                        {item.price}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#664465] group-hover:translate-x-1 transition-transform">
                      View Wall <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Floating Bottom Bar for Mobile Booking */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#664465]/95 backdrop-blur-md border-t border-[#FFFDE8]/20 px-5 py-3 shadow-2xl flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-[#C9A97A] font-semibold block leading-none">
            {design.turnaround}
          </span>
          <span className="font-serif text-lg font-bold text-white leading-tight">
            {design.price}
          </span>
        </div>
        <button
          type="button"
          onClick={handleOpenConsultation}
          className="btn-gold-cta px-4 py-2.5 text-xs font-bold rounded-full shadow-md"
        >
          <span>Book Makeover</span>
          <ArrowUpRight size={14} />
        </button>
      </div>

      <ConsultationDialog
        open={consultationOpen}
        onOpenChange={setConsultationOpen}
        initialService={`Wall Revamp: ${design.name}`}
      />

      <SiteFooter onOpenConsultation={() => handleOpenConsultation()} />
    </div>
  );
}
