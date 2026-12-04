import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Compass,
  ExternalLink,
  Home,
  Layers,
  Layout,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Palette,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import bedroomImage from "@/assets/hue-pie-bedroom.jpg";
import kitchenImage from "@/assets/hue-pie-kitchen.jpg";
import livingLuxuryImage from "@/assets/hue-pie-living-luxury.jpg";
import livingRoomImage from "@/assets/hue-pie-living-room.jpg";
import materialsImage from "@/assets/hue-pie-materials.jpg";
import scandinavianImage from "@/assets/hue-pie-scandinavian-warm.jpg";
import wardrobeImage from "@/assets/hue-pie-wardrobe-suite.jpg";
import wallHeroImage from "@/assets/wall-hero.jpg";
import wallEntryImage from "@/assets/wall-entry.jpg";
import conceptCeilingImage from "@/assets/concept-ceiling.jpg";
import conceptFlooringImage from "@/assets/concept-flooring.jpg";
import conceptMirrorImage from "@/assets/concept-mirror.jpg";
import furnishingsSofaImage from "@/assets/furnishings-sofa.jpg";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ConsultationDialog } from "@/components/ConsultationDialog";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HUE_PIE_CONTACT } from "@/lib/contact-config";
import { ECOSYSTEM_URLS } from "@/lib/ecosystem-config";
import { submitEnquiryServerFn } from "@/lib/enquiry-server";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hue & Pie | Interior Design & Home-Improvement Ecosystem" },
      {
        name: "description",
        content:
          "Hue & Pie delivers coordinated interior design and home-improvement solutions across Wall Design, Ceiling Design, Flooring Solutions, Mirror Design, and Furnishings & Textures.",
      },
      { property: "og:title", content: "Hue & Pie | Interiors, Your Way." },
      {
        property: "og:description",
        content:
          "Explore Wall Design, Ceiling Design, Flooring Solutions, Mirror Design, and Furnishings & Textures from Hue & Pie.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://hue-and-pie.vercel.app/" },
      { property: "og:image", content: "https://hue-and-pie.vercel.app/og-image.png" },
      { property: "og:image:secure_url", content: "https://hue-and-pie.vercel.app/og-image.png" },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Hue & Pie | Interiors, Your Way." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Hue & Pie | Interiors, Your Way." },
      {
        name: "twitter:description",
        content:
          "Coordinated interior and home-improvement solutions across walls, ceilings, flooring, mirrors, and curated furnishings.",
      },
      { name: "twitter:image", content: "https://hue-and-pie.vercel.app/og-image.png" },
    ],
  }),
  component: HomePage,
});

const SERVICE_VERTICAL_OPTIONS = [
  "Wall Design",
  "Ceiling Design",
  "Flooring Solutions",
  "Mirror Design",
  "Furnishings & Textures",
];

const conceptVerticalCards = [
  {
    id: "wall-design",
    title: "Wall Design",
    buttonLabel: "Explore Wall Design",
    href: ECOSYSTEM_URLS.wallConcepts,
    image: wallHeroImage,
    alt: "Hue & Pie Wall Design architectural wall finishes",
  },
  {
    id: "ceiling-design",
    title: "Ceiling Design",
    buttonLabel: "Explore Ceiling Design",
    href: ECOSYSTEM_URLS.ceilingConcepts,
    image: conceptCeilingImage,
    alt: "Hue & Pie Ceiling Design cove and architectural lighting",
  },
  {
    id: "flooring-solutions",
    title: "Flooring Solutions",
    buttonLabel: "Explore Flooring",
    href: ECOSYSTEM_URLS.flooringConcepts,
    image: conceptFlooringImage,
    alt: "Hue & Pie Flooring Solutions wood-look and stone surface finishes",
  },
  {
    id: "mirror-design",
    title: "Mirror Design",
    buttonLabel: "Explore Mirrors",
    href: ECOSYSTEM_URLS.mirrorConcepts,
    image: conceptMirrorImage,
    alt: "Hue & Pie Mirror Design decorative and full-length mirrors",
  },
];

const furnishingsCategories = [
  {
    name: "Curtains",
    image: bedroomImage,
    alt: "Layered floor-to-ceiling sheer and drape curtains (illustrative interior visual)",
    note: "Tailored sheer and blackout drapery paired to room palettes.",
  },
  {
    name: "Window Blinds",
    image: scandinavianImage,
    alt: "Sunlit tailored window treatment and blinds styling (illustrative interior visual)",
    note: "Roman, roller, and light-filtering blind options for balanced daylight.",
  },
  {
    name: "Sofa Covers",
    image: furnishingsSofaImage,
    alt: "Custom fitted textured upholstery sofa covers with muted plum cushions",
    note: "Fitted textured upholstery covers in linen, cotton, and woven blends.",
  },
  {
    name: "Wallpapers",
    image: wallEntryImage,
    alt: "Vendor-supplied textured architectural wallpaper finish (illustrative interior visual)",
    note: "Curated vendor-supplied wallpaper collections selected and installed for your walls.",
    vendorNote: "Vendor-supplied collection",
  },
  {
    name: "Fabrics, Textures & Finishes",
    image: materialsImage,
    alt: "Curated upholstery fabrics, wood tones, and material finishes palette",
    note: "Coordinated soft fabrics, tactile weaves, and surface finishes.",
  },
];

const inspirationShowcase = [
  {
    id: "wall-living",
    vertical: "Wall Design",
    title: "Living Space Wall Styling",
    description: "Warm walnut accents, balanced proportions, and subtle ambient illumination.",
    image: livingRoomImage,
    alt: "Hue & Pie living room architectural wall inspiration",
    ctaLabel: "Explore Wall Design",
    href: ECOSYSTEM_URLS.wallConcepts,
  },
  {
    id: "ceiling-living",
    vertical: "Ceiling Design",
    title: "Layered Cove & Ceiling Lighting",
    description: "Concealed perimeter light channels framing open living and dining spaces.",
    image: conceptCeilingImage,
    alt: "Hue & Pie ceiling design and warm indirect lighting inspiration",
    ctaLabel: "Explore Ceiling Design",
    href: ECOSYSTEM_URLS.ceilingConcepts,
  },
  {
    id: "flooring-warm",
    vertical: "Flooring Solutions",
    title: "Seamless Wood-Look & Neutral Floors",
    description: "Warm underfoot textures anchored to sunlit seating and dining zones.",
    image: conceptFlooringImage,
    alt: "Hue & Pie warm oak flooring inspiration",
    ctaLabel: "Explore Flooring",
    href: ECOSYSTEM_URLS.flooringConcepts,
  },
  {
    id: "mirror-wardrobe",
    vertical: "Mirror Design",
    title: "Dressing Suite & Arched Mirrors",
    description: "Full-length mirror compositions enhancing depth, light, and dressing spaces.",
    image: conceptMirrorImage,
    alt: "Hue & Pie full-length mirror installation inspiration",
    ctaLabel: "Explore Mirrors",
    href: ECOSYSTEM_URLS.mirrorConcepts,
  },
  {
    id: "kitchen-joinery",
    vertical: "Complete Interiors",
    title: "Modular Kitchen & Dining Continuity",
    description: "Matte cabinetry surfaces paired with quartz counters and warm daylighting.",
    image: kitchenImage,
    alt: "Hue & Pie modular kitchen design inspiration",
    ctaLabel: "Request Kitchen Consultation",
    serviceTrigger: "Complete Home Interiors",
  },
  {
    id: "wardrobe-storage",
    vertical: "Complete Interiors",
    title: "Wardrobes & Dressing Architecture",
    description: "Floor-to-ceiling tinted glass and warm wood finishes tailored to room layouts.",
    image: wardrobeImage,
    alt: "Hue & Pie wardrobe suite design inspiration",
    ctaLabel: "Request Storage Consultation",
    serviceTrigger: "Wardrobes & Storage",
  },
];

const howItWorksSteps = [
  {
    number: "01",
    title: "Explore Services",
    desc: "Browse Wall, Ceiling, Flooring, Mirror, and Furnishings & Textures services.",
  },
  {
    number: "02",
    title: "Discover Designs",
    desc: "View curated design inspirations and surface directions across rooms.",
  },
  {
    number: "03",
    title: "Select Favourites",
    desc: "Choose one or multiple designs that match your home and aesthetic.",
  },
  {
    number: "04",
    title: "Submit an Enquiry",
    desc: "Share your contact details, location, and project requirements online.",
  },
  {
    number: "05",
    title: "Connect With Our Team",
    desc: "Our consultation team reviews your brief and contacts you directly.",
  },
  {
    number: "06",
    title: "Arrange a Site Visit",
    desc: "Meet at your location to assess measurements, lighting, and material options.",
  },
  {
    number: "07",
    title: "Receive a Quotation",
    desc: "Get a clear quotation prepared specifically around your project requirements.",
  },
];

const whyChoosePillars = [
  {
    icon: Layout,
    title: "Multiple Design Disciplines Under One Brand",
    desc: "Explore specialised wall, ceiling, flooring, mirror, and furnishings services together instead of coordinating unrelated vendors.",
  },
  {
    icon: Compass,
    title: "Personalised Design Assistance",
    desc: "Designs and finishes are guided around your room proportions, natural light, and daily routines.",
  },
  {
    icon: Sparkles,
    title: "Professional Project Consultation",
    desc: "Discuss practical surface combinations, installation sequencing, and aesthetic alignment before committing.",
  },
  {
    icon: Palette,
    title: "Curated Material & Finish Options",
    desc: "Compare tactile laminates, wood tones, stone looks, mirrors, and vendor-supplied wallpapers and upholstery fabrics.",
  },
  {
    icon: MapPin,
    title: "Site Visits & Requirement Discussions",
    desc: "On-site evaluation ensures dimensions, site conditions, and layout constraints are reviewed accurately.",
  },
  {
    icon: Layers,
    title: "Solutions for Different Budgets",
    desc: "Flexible scope options ranging from single-room feature upgrades to coordinated multi-room interiors.",
  },
];

const homeBudgets = [
  {
    config: "2 BHK Spaces",
    scope: "Living, Dining, Kitchen & 2 Bedrooms",
    image: scandinavianImage,
  },
  {
    config: "3 BHK Spaces",
    scope: "Living, Dining, Bedrooms & Custom Surfaces",
    image: livingLuxuryImage,
  },
  {
    config: "4 BHK & Duplex",
    scope: "Expansive Walls, Ceilings, Flooring & Joinery",
    image: livingRoomImage,
  },
  {
    config: "Independent Homes",
    scope: "Coordinated Multi-Room Interior Upgrades",
    image: wardrobeImage,
  },
];

const interiorStyles = [
  {
    name: "Modern Luxury",
    image: livingLuxuryImage,
  },
  {
    name: "Contemporary",
    image: livingRoomImage,
  },
  {
    name: "Minimalist",
    image: scandinavianImage,
  },
  {
    name: "Warm Natural",
    image: materialsImage,
  },
  {
    name: "Classic Elegance",
    image: bedroomImage,
  },
  {
    name: "Soft Functional",
    image: kitchenImage,
  },
];

const faqs = [
  {
    question: "How do Hue & Pie's four specialist websites work together?",
    answer:
      "Hue & Pie serves as the main studio portfolio, while Wall Design, Ceiling Design, Flooring Solutions, and Mirror Design each offer focused design browsing. You can explore each dedicated studio and submit an enquiry from any site to our team.",
  },
  {
    question: "Are Furnishings & Textures available alongside your interior services?",
    answer:
      "Yes. Along with wall, ceiling, flooring, and mirror design, we assist with curtains, window blinds, sofa covers, fabrics, textures, finishes, and vendor-supplied wallpaper collections.",
  },
  {
    question: "Do you manufacture wallpapers in-house?",
    answer:
      "No. Our wallpaper options are curated vendor-supplied collections rather than manufactured by Hue & Pie, allowing us to help you pair reliable patterns and textures with your overall interior scheme.",
  },
  {
    question: "How do I get pricing for my space?",
    answer:
      "Submit your enquiry with your preferred service, project location, and requirements. Our team will connect with you, arrange a site visit to assess dimensions and site conditions, and share a tailored quotation.",
  },
  {
    question: "Where is Hue & Pie located and how can I contact you directly?",
    answer: `Our studio is located at ${HUE_PIE_CONTACT.address}. You can also call or WhatsApp us at ${HUE_PIE_CONTACT.phoneDisplay} or email ${HUE_PIE_CONTACT.email}.`,
  },
];

function HomePage() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationService, setConsultationService] = useState("");
  const [consultationStyle, setConsultationStyle] = useState("");

  const [activeProjectFilter, setActiveProjectFilter] = useState("All");
  const [activeTransformationTab, setActiveTransformationTab] = useState(0);

  // Hero Compact Enquiry Form (SMTP)
  const [heroForm, setHeroForm] = useState({
    name: "",
    phone: "",
    serviceVertical: "Wall Design",
    requirements: "",
  });
  const [heroSubmitting, setHeroSubmitting] = useState(false);
  const [heroSuccess, setHeroSuccess] = useState(false);
  const [heroError, setHeroError] = useState<string | null>(null);

  // Final Consultation Section Form (SMTP)
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    email: "",
    serviceVertical: "Wall Design",
    location: "",
    requirements: "",
    preferredVisitDetails: "Site Visit Requested — Flexible Dates",
  });
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenConsultation = (service = "", style = "") => {
    setConsultationService(service);
    setConsultationStyle(style);
    setConsultationOpen(true);
  };

  const handleHeroFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroForm.name.trim() || !heroForm.phone.trim()) return;

    setHeroSubmitting(true);
    setHeroError(null);

    try {
      const result = await submitEnquiryServerFn({
        data: {
          name: heroForm.name,
          phone: heroForm.phone,
          serviceVertical: heroForm.serviceVertical,
          requirements: heroForm.requirements,
          sourceWebsite: "Hue & Pie Main Website (Hero Enquiry Form)",
        },
      });

      if (result.ok) {
        setHeroSuccess(true);
      } else {
        setHeroError(
          result.error ||
            "Unable to deliver via email server right now. Please reach us directly via phone or WhatsApp.",
        );
      }
    } catch (err) {
      setHeroError(
        err instanceof Error
          ? err.message
          : "Network error submitting enquiry. Please use WhatsApp or direct phone.",
      );
    } finally {
      setHeroSubmitting(false);
    }
  };

  const handleContactFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.phone.trim()) return;

    setContactSubmitting(true);
    setContactError(null);

    try {
      const result = await submitEnquiryServerFn({
        data: {
          name: contactForm.name,
          phone: contactForm.phone,
          email: contactForm.email,
          serviceVertical: contactForm.serviceVertical,
          location: contactForm.location,
          requirements: contactForm.requirements,
          preferredVisitDetails: contactForm.preferredVisitDetails,
          sourceWebsite: "Hue & Pie Main Website (Consultation Section)",
        },
      });

      if (result.ok) {
        setContactSuccess(true);
      } else {
        setContactError(
          result.error ||
            "Unable to deliver via email server right now. Please reach us directly via phone or WhatsApp.",
        );
      }
    } catch (err) {
      setContactError(
        err instanceof Error
          ? err.message
          : "Network error submitting consultation request. Please call or WhatsApp us.",
      );
    } finally {
      setContactSubmitting(false);
    }
  };

  const filteredInspiration =
    activeProjectFilter === "All"
      ? inspirationShowcase
      : inspirationShowcase.filter((item) => item.vertical === activeProjectFilter);

  return (
    <main className="bg-[#FFFDE8] text-[#2B2230] min-h-screen selection:bg-[#664465] selection:text-[#FFFDE8] font-sans antialiased text-base">
      <SiteHeader activePage="home" onOpenConsultation={handleOpenConsultation} />

      {/* =========================================================================
          2.1 HERO SECTION — Headline, Description, Visual, CTA & Compact Enquiry Form
          ========================================================================= */}
      <section
        className="relative min-h-screen lg:min-h-svh flex items-center overflow-hidden bg-[#664465]"
        id="home"
      >
        <img
          src={livingLuxuryImage}
          alt="Thoughtful modern living space designed by Hue & Pie"
          width={1808}
          height={1200}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ zIndex: 0 }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#2B2230]/75 sm:bg-transparent"
          style={{
            zIndex: 1,
            background: [
              "linear-gradient(90deg, rgba(43,34,48,0.96) 0%, rgba(43,34,48,0.88) 42%, rgba(43,34,48,0.58) 68%, rgba(43,34,48,0.16) 100%)",
              "linear-gradient(0deg, rgba(43,34,48,0.72) 0%, transparent 50%)",
            ].join(", "),
          }}
        />

        <div className="relative w-full section-wrap" style={{ zIndex: 2 }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center py-28 lg:py-24">
            {/* Left Headline & Intro */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7 flex flex-col"
            >
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A97A] mb-5">
                <span className="w-6 h-px bg-[#C9A97A]" />
                Hue &amp; Pie &bull; Interior &amp; Home-Improvement Solutions
              </span>

              <h1
                className="font-serif font-normal text-[#FFFDE8] leading-[1.12] tracking-tight mb-5"
                style={{ fontSize: "clamp(36px, 5.2vw, 66px)" }}
              >
                Thoughtful Interiors,
                <br />
                <em className="text-[#C9A97A] italic">Shaped Around You.</em>
              </h1>

              <p
                className="text-[#FFFDE8]/85 leading-relaxed mb-8 max-w-[540px]"
                style={{ fontSize: "clamp(15px, 1.15vw, 18px)" }}
              >
                Explore coordinated home-improvement and interior solutions from Hue &amp; Pie across
                architectural walls, ceilings, flooring, mirrors, and curated furnishings &amp;
                textures — backed by personalised site consultation.
              </p>

              <div className="hero-actions flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleOpenConsultation("Wall Design")}
                  className="btn-gold-cta px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-bold shadow-lg hover:shadow-xl w-auto"
                >
                  <span style={{ color: "#FFFFFF" }}>Request a Consultation</span>
                  <ArrowUpRight size={16} color="#FFFFFF" className="shrink-0" />
                </button>
                <a
                  href="#services"
                  style={{ color: "#FFFFFF" }}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/60 bg-white/10 backdrop-blur-sm !text-white font-semibold text-sm hover:bg-white/20 transition-all cursor-pointer shadow-sm w-auto"
                >
                  <span style={{ color: "#FFFFFF" }}>Our Design Services</span>
                  <ArrowRight size={16} color="#FFFFFF" className="shrink-0" />
                </a>
              </div>
            </motion.div>

            {/* Right Compact Hero Enquiry Form */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              id="hero-consultation-card"
              className="block lg:col-span-5 w-full mt-4 lg:mt-0"
            >
              <div
                className="rounded-[28px] overflow-hidden shadow-2xl border border-[#FFFDE8]/15"
                style={{ background: "rgba(255,253,232,0.97)", backdropFilter: "blur(24px)" }}
              >
                <div
                  className="px-6 sm:px-7 pt-6 pb-4 border-b border-[#E3D9C6]"
                  style={{ background: "rgba(243,236,221,0.5)" }}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#664465]" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#664465]">
                      Quick Project Enquiry
                    </span>
                  </div>
                  <h2 className="font-serif text-[22px] sm:text-[25px] font-normal text-[#2B2230] leading-tight">
                    Connect With Hue &amp; Pie
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6B5F6B] mt-1">
                    Choose a service and share a short note to arrange a site visit.
                  </p>
                </div>

                {heroSuccess ? (
                  <div className="px-6 sm:px-7 py-10 text-center space-y-4">
                    <div className="w-14 h-14 mx-auto rounded-full bg-[#EFE6EE] flex items-center justify-center text-[#664465]">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-serif text-2xl text-[#2B2230]">Enquiry Sent</h3>
                    <p className="text-xs sm:text-sm text-[#6B5F6B] leading-relaxed">
                      Thank you, <strong>{heroForm.name}</strong>. Your{" "}
                      <strong>{heroForm.serviceVertical}</strong> enquiry has been sent to{" "}
                      <strong>{HUE_PIE_CONTACT.email}</strong>. Our team will contact you at{" "}
                      <strong>{heroForm.phone}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setHeroSuccess(false);
                        setHeroForm({
                          name: "",
                          phone: "",
                          serviceVertical: "Wall Design",
                          requirements: "",
                        });
                      }}
                      className="btn-secondary text-xs px-5 py-2.5"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleHeroFormSubmit} className="px-6 sm:px-7 py-5 space-y-3.5">
                    {heroError && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-900 text-xs space-y-1.5">
                        <div className="flex items-start gap-2 font-medium">
                          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                          <span>{heroError}</span>
                        </div>
                        <a
                          href={HUE_PIE_CONTACT.whatsappHref(
                            `Hi Hue & Pie, my name is ${heroForm.name} (${heroForm.phone}). Enquiry for ${heroForm.serviceVertical}: ${heroForm.requirements}`,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#128C7E] underline pl-6"
                        >
                          Message us directly on WhatsApp instead
                        </a>
                      </div>
                    )}

                    {/* Name */}
                    <div className="relative">
                      <input
                        type="text"
                        required
                        id="hero-name"
                        placeholder=" "
                        value={heroForm.name}
                        onChange={(e) => setHeroForm({ ...heroForm, name: e.target.value })}
                        className="peer w-full px-4 pt-5 pb-2 rounded-2xl bg-white border border-[#E3D9C6] text-[#2B2230] text-sm placeholder-transparent focus:outline-none focus:border-[#664465] focus:ring-1 focus:ring-[#664465]/20 transition-all"
                      />
                      <label
                        htmlFor="hero-name"
                        className="absolute left-4 top-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#664465] peer-placeholder-shown:top-[13px] peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-[#6B5F6B]/60 peer-placeholder-shown:font-normal transition-all pointer-events-none"
                      >
                        Your Full Name *
                      </label>
                    </div>

                    {/* Phone */}
                    <div className="flex rounded-2xl border border-[#E3D9C6] bg-white overflow-hidden focus-within:border-[#664465] focus-within:ring-1 focus-within:ring-[#664465]/20 transition-all">
                      <span className="px-3.5 flex items-center text-[#664465] font-bold text-sm border-r border-[#E3D9C6] bg-[#F3ECDD] shrink-0">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        aria-label="Phone number"
                        placeholder="Phone number *"
                        value={heroForm.phone}
                        onChange={(e) => setHeroForm({ ...heroForm, phone: e.target.value })}
                        className="w-full px-3.5 py-3 text-sm text-[#2B2230] placeholder:text-[#6B5F6B]/60 bg-transparent focus:outline-none"
                      />
                    </div>

                    {/* Service Vertical */}
                    <div className="relative">
                      <select
                        id="hero-vertical"
                        value={heroForm.serviceVertical}
                        onChange={(e) =>
                          setHeroForm({ ...heroForm, serviceVertical: e.target.value })
                        }
                        className="w-full px-4 pt-5 pb-2 rounded-2xl bg-white border border-[#E3D9C6] text-[#2B2230] text-sm focus:outline-none focus:border-[#664465] cursor-pointer"
                      >
                        {SERVICE_VERTICAL_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <span className="absolute left-4 top-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#664465] pointer-events-none">
                        Interior Service
                      </span>
                    </div>

                    {/* Short Description */}
                    <div>
                      <textarea
                        rows={2}
                        placeholder="Short description of your requirement (rooms, location, ideas)..."
                        value={heroForm.requirements}
                        onChange={(e) =>
                          setHeroForm({ ...heroForm, requirements: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#E3D9C6] text-sm text-[#2B2230] placeholder:text-[#6B5F6B]/60 focus:outline-none focus:border-[#664465] focus:ring-1 focus:ring-[#664465]/20 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={heroSubmitting}
                      className="btn-gold-cta w-full py-3.5 text-sm font-bold shadow-lg hover:shadow-xl disabled:opacity-60"
                    >
                      {heroSubmitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin" color="#FFFFFF" />
                          <span style={{ color: "#FFFFFF" }}>Sending Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <span style={{ color: "#FFFFFF" }}>Submit Enquiry</span>
                          <ArrowUpRight size={16} color="#FFFFFF" className="shrink-0" />
                        </>
                      )}
                    </button>

                    <p className="text-[11px] text-center text-[#6B5F6B] flex items-center justify-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#664465]" />
                      <span>Direct Consultation &bull; {HUE_PIE_CONTACT.phoneDisplay}</span>
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2.2 OUR DESIGN SERVICES — Four Specialist Studios
          ========================================================================= */}
      <section
        className="py-16 sm:py-24 bg-[#664465] text-[#FFFDE8] relative overflow-hidden"
        id="services"
      >
        <div className="section-wrap relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A97A] block mb-2.5">
              Four Specialised Studios
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal text-[#FFFDE8] mb-3 leading-tight">
              Our Design Services
            </h2>
            <p className="text-sm sm:text-base text-[#FFFDE8]/80 leading-relaxed">
              Visit each dedicated Hue &amp; Pie design studio to browse curated surface finishes
              and architectural solutions tailored to your space.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {conceptVerticalCards.map((card, idx) => (
              <motion.a
                key={card.id}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="group rounded-[28px] overflow-hidden bg-[#FFFDE8] text-[#2B2230] border border-white/15 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3ECDD]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 sm:p-7 flex items-center justify-between gap-4 bg-[#FFFDE8]">
                  <h3 className="font-serif text-2xl sm:text-[26px] font-medium text-[#2B2230] group-hover:text-[#664465] transition-colors">
                    {card.title}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#664465] text-[#FFFDE8] text-xs font-semibold group-hover:bg-[#4F3150] transition-colors shrink-0">
                    <span>{card.buttonLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          2.3 FURNISHINGS & TEXTURES SECTION
          ========================================================================= */}
      <section
        className="py-16 sm:py-24 bg-[#F3ECDD]/50 border-b border-[#E3D9C6]"
        id="furnishings"
      >
        <div className="section-wrap">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <span className="eyebrow block mb-2">Additional Collection</span>
              <h2 className="section-title text-[#2B2230] mb-3">Furnishings &amp; Textures</h2>
              <p className="text-base sm:text-lg text-[#6B5F6B] leading-relaxed">
                Complement your walls, ceilings, flooring, and mirrors with soft furnishings, window
                treatments, and surface finishes curated around your space.
              </p>
            </motion.div>

            <button
              type="button"
              onClick={() => handleOpenConsultation("Furnishings & Textures")}
              className="btn-primary px-6 py-3 text-xs sm:text-sm shrink-0 w-fit"
            >
              <span>Enquire About Furnishings &amp; Textures</span>
              <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {furnishingsCategories.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                onClick={() =>
                  handleOpenConsultation(
                    "Furnishings & Textures",
                    `Category: ${item.name}`,
                  )
                }
                className="group cursor-pointer rounded-[24px] overflow-hidden bg-[#FFFDE8] border border-[#E3D9C6] shadow-xs hover:border-[#664465] hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3ECDD]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {item.vendorNote && (
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#2B2230]/80 backdrop-blur-sm text-[#FFFDE8] text-[10px] font-semibold uppercase tracking-wider">
                        {item.vendorNote}
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#2B2230] group-hover:text-[#664465] transition-colors mb-2">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B5F6B] leading-relaxed">
                      {item.note}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t border-[#E3D9C6]/70 flex items-center justify-between text-xs font-semibold text-[#664465]">
                  <span>Request Swatch Consultation</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          2.4 FEATURED PROJECTS / INSPIRATION (Organised by Vertical)
          ========================================================================= */}
      <section className="py-16 sm:py-24 section-wrap" id="projects">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10"
        >
          <div>
            <span className="eyebrow block mb-2">Design Inspiration</span>
            <h2 className="section-title text-[#2B2230] mb-2">Featured Design Inspiration</h2>
            <p className="text-base sm:text-lg text-[#6B5F6B]">
              Visual directions across Hue &amp; Pie interior spaces. Select any discipline to explore
              its dedicated studio.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              "All",
              "Wall Design",
              "Ceiling Design",
              "Flooring Solutions",
              "Mirror Design",
              "Complete Interiors",
            ].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveProjectFilter(cat)}
                className={`tab-pill ${activeProjectFilter === cat ? "tab-pill-active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredInspiration.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-[26px] overflow-hidden bg-[#FFFDE8] border border-[#E3D9C6] shadow-xs hover:border-[#664465] hover:shadow-xl transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-60 sm:h-64 w-full overflow-hidden bg-[#F3ECDD]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#664465]/90 text-[#FFFDE8] text-[11px] font-semibold">
                    {item.vertical}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#2B2230] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B5F6B] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#E3D9C6]/70">
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full text-xs font-bold text-[#664465] hover:text-[#4F3150] transition-colors"
                  >
                    <span>{item.ctaLabel}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleOpenConsultation(item.serviceTrigger || "Complete Home Interiors")}
                    className="inline-flex items-center justify-between w-full text-xs font-bold text-[#664465] hover:text-[#4F3150] transition-colors cursor-pointer"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SPACES FOR DIFFERENT BUDGETS
          ========================================================================= */}
      <section className="py-14 sm:py-20 bg-[#F3ECDD]/40 border-y border-[#E3D9C6]" id="budgets">
        <div className="section-wrap">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="section-title text-[#2B2230] mb-2">Solutions for Every Home Size</h2>
            <p className="text-base sm:text-lg text-[#6B5F6B]">
              Scoped around your apartment or independent home requirements and budget after site assessment.
            </p>
          </motion.div>

          <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 gap-5 px-1 -mx-1 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 md:overflow-visible md:pb-0">
            {homeBudgets.map((item, idx) => (
              <motion.div
                key={item.config}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                onClick={() => handleOpenConsultation("Complete Home Interiors", item.config)}
                className="shrink-0 w-[82vw] max-w-[330px] snap-center md:w-auto md:max-w-none rounded-[24px] overflow-hidden bg-[#FFFDE8] border border-[#E3D9C6] shadow-xs hover:shadow-xl hover:border-[#664465] transition-all duration-300 group cursor-pointer flex flex-col"
              >
                <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-[#F3ECDD]">
                  <img
                    src={item.image}
                    alt={item.config}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-5 bg-[#FFFDE8] flex flex-col flex-1 justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#2B2230] group-hover:text-[#664465] transition-colors">
                      {item.config}
                    </h3>
                    <p className="text-xs text-[#6B5F6B] mt-1">{item.scope}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#664465] pt-2">
                    Discuss Scope <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          2.6 WHY CHOOSE HUE & PIE
          ========================================================================= */}
      <section className="py-16 sm:py-24 section-wrap" id="why-us">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <span className="eyebrow block mb-2">Our Service Approach</span>
          <h2 className="section-title text-[#2B2230] mb-2">Why Choose Hue &amp; Pie</h2>
          <p className="text-base sm:text-lg text-[#6B5F6B]">
            Connected architectural disciplines, personalised guidance, and direct consultation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChoosePillars.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="p-6 sm:p-7 rounded-[24px] bg-[#F3ECDD]/45 border border-[#E3D9C6] shadow-2xs hover:border-[#664465] hover:bg-[#FFFDE8] hover:shadow-lg transition-all"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#664465]/10 text-[#664465] flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-medium text-[#2B2230] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#6B5F6B] leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          ESTIMATE YOUR HOME COST (PRICE CALCULATOR)
          ========================================================================= */}
      <section className="py-16 sm:py-24 bg-[#664465] text-[#FFFDE8]" id="estimate">
        <div className="section-wrap">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A97A] block mb-2">
              Price Calculator
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#FFFDE8] mb-2">
              Estimate Your Home Cost
            </h2>
            <p className="text-sm sm:text-base text-[#FFFDE8]/85">
              Calculate the approximate cost of your interiors based on your rooms and design scope.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: Home,
                title: "Full Home",
                service: "Complete Home Interiors",
                desc: "Complete living, dining, modular kitchen, and bedrooms tailored to your floor plan.",
                action: "Calculate Full Home",
              },
              {
                icon: Layout,
                title: "Kitchen",
                service: "Modular Kitchens",
                desc: "L-shaped, Parallel, or Island layouts tailored to your cabinetry finishes and workflow.",
                action: "Calculate Kitchen",
              },
              {
                icon: Layers,
                title: "Wardrobes",
                service: "Wardrobes & Storage",
                desc: "Floor-to-ceiling sliding or swing wardrobes with custom storage and finish options.",
                action: "Calculate Wardrobe",
              },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                whileHover={{ y: -4 }}
                className="p-7 sm:p-8 rounded-[26px] bg-[#664465]/80 border border-[#C9A97A]/30 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#C9A97A]/20 text-[#C9A97A] flex items-center justify-center mb-5">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#FFFDE8] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#FFFDE8]/85 mb-6 leading-relaxed">{item.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenConsultation(item.service, item.action)}
                  className="btn-cream w-full justify-center text-sm py-3 cursor-pointer"
                >
                  <span>{item.action}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          2.5 HOW IT WORKS — 7-Step Customer Journey
          ========================================================================= */}
      <section className="py-16 sm:py-24 bg-[#F3ECDD]/45 border-y border-[#E3D9C6]" id="process">
        <div className="section-wrap">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
          >
            <span className="eyebrow block mb-2">Simple &amp; Structured</span>
            <h2 className="section-title text-[#2B2230] mb-2">How It Works</h2>
            <p className="text-base sm:text-lg text-[#6B5F6B]">
              From discovering designs across our studios to arranging a site visit and receiving your quotation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {howItWorksSteps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="p-6 rounded-[24px] bg-[#FFFDE8] border border-[#E3D9C6] shadow-xs hover:border-[#664465] transition-all flex flex-col"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#664465] text-[#FFFDE8] flex items-center justify-center font-serif text-lg font-bold shadow-sm border border-[#C9A97A] mb-4">
                  {step.number}
                </div>
                <h3 className="font-serif text-xl font-medium text-[#2B2230] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#6B5F6B] leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          STYLE DIRECTIONS + BEFORE & AFTER VISUAL SHOWCASE
          ========================================================================= */}
      <section className="py-16 sm:py-24 section-wrap" id="styles">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
        >
          <h2 className="section-title text-[#2B2230] mb-2">Design Style Directions</h2>
          <p className="text-base sm:text-lg text-[#6B5F6B]">
            Explore interior directions that harmonize across walls, ceilings, flooring, and mirrors.
          </p>
        </motion.div>

        <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 gap-5 px-1 -mx-1 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 sm:overflow-visible sm:pb-0 mb-16">
          {interiorStyles.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              whileHover={{ y: -5 }}
              onClick={() => handleOpenConsultation("Complete Home Interiors", item.name)}
              className="shrink-0 w-[80vw] max-w-[320px] snap-center sm:w-auto sm:max-w-none group cursor-pointer rounded-[24px] overflow-hidden bg-[#FFFDE8] border border-[#E3D9C6] shadow-xs hover:shadow-xl hover:border-[#664465] transition-all flex flex-col"
            >
              <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#F3ECDD]">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-5 bg-[#FFFDE8] flex items-center justify-between gap-3">
                <h3 className="font-serif text-xl font-medium text-[#2B2230] group-hover:text-[#664465] transition-colors">
                  {item.name}
                </h3>
                <div className="w-8 h-8 rounded-full bg-[#F3ECDD] text-[#664465] flex items-center justify-center shrink-0 group-hover:bg-[#664465] group-hover:text-white transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Before & After Concept Comparison */}
        <div id="transformations">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="eyebrow block mb-1">Visual Comparison</span>
              <h2 className="section-title text-[#2B2230] mb-1">Before &amp; After Perspectives</h2>
              <p className="text-sm sm:text-base text-[#6B5F6B]">
                Drag the handle to compare architectural styling options.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 0, label: "Living Space" },
                { id: 1, label: "Kitchen & Surfaces" },
                { id: 2, label: "Bedroom & Dressing" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTransformationTab(tab.id)}
                  className={`tab-pill ${activeTransformationTab === tab.id ? "tab-pill-active" : ""}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 sm:p-6 rounded-[26px] bg-[#F3ECDD]/40 border border-[#E3D9C6] shadow-xs">
            {activeTransformationTab === 0 && (
              <BeforeAfterSlider
                beforeImage={livingRoomImage}
                afterImage={livingLuxuryImage}
                title="Living & Seating Zone"
                description="Layered ceiling illumination paired with warm wall finishes and upholstery."
                beforeLabel="Warm Neutral Interior"
                afterLabel="Layered Lighting Layout"
              />
            )}
            {activeTransformationTab === 1 && (
              <BeforeAfterSlider
                beforeImage={kitchenImage}
                afterImage={materialsImage}
                title="Kitchen & Material Finishes"
                description="Coordinating cabinetry surfaces with curated stone, laminate, and brass tones."
                beforeLabel="Installed Kitchen View"
                afterLabel="Coordinated Finish Palette"
              />
            )}
            {activeTransformationTab === 2 && (
              <BeforeAfterSlider
                beforeImage={bedroomImage}
                afterImage={wardrobeImage}
                title="Bedroom & Wardrobe Corner"
                description="Harmonizing restful bedroom textiles with structured storage and mirror reflections."
                beforeLabel="Bedroom Sanctuary"
                afterLabel="Dressing & Mirror Suite"
              />
            )}
          </div>
        </div>
      </section>

      {/* =========================================================================
          FAQS
          ========================================================================= */}
      <section className="py-14 sm:py-20 bg-[#F3ECDD]/40 border-t border-[#E3D9C6]" id="faq">
        <div className="section-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16 items-start">
            <div className="lg:sticky lg:top-28">
              <span className="eyebrow block mb-2">Got Questions?</span>
              <h2 className="font-serif text-2xl sm:text-[36px] font-normal text-[#2B2230] mb-3 leading-tight">
                Common Questions
              </h2>
              <p className="text-sm sm:text-base text-[#6B5F6B] leading-relaxed">
                Helpful answers about our services, site visits, and consultation workflow.
              </p>
            </div>

            <div>
              <Accordion
                type="single"
                collapsible
                className="divide-y divide-[#E3D9C6] border-y border-[#E3D9C6]"
              >
                {faqs.map((faq, idx) => (
                  <AccordionItem key={idx} value={`faq-${idx}`} className="border-b-0 group">
                    <AccordionTrigger className="text-base sm:text-xl font-medium text-[#2B2230] hover:text-[#664465] hover:no-underline py-4 sm:py-6 cursor-pointer text-left transition-colors leading-snug">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm sm:text-[17px] text-[#6B5F6B] leading-relaxed pb-4 sm:pb-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2.7 FINAL ENQUIRY SECTION — Full SMTP Consultation Form + Studio Contact
          ========================================================================= */}
      <section className="py-16 sm:py-24 bg-[#F3ECDD]/65 border-t border-[#E3D9C6]" id="contact">
        <div className="section-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Info Card */}
            <div className="lg:col-span-5 bg-[#664465] text-[#FFFDE8] rounded-[30px] p-7 sm:p-10 shadow-xl space-y-6">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A97A] block mb-2">
                  Get in Touch
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#FFFDE8] leading-tight mb-3">
                  Discuss Your Project With Hue &amp; Pie
                </h2>
                <p className="text-sm sm:text-base text-[#FFFDE8]/80 leading-relaxed">
                  Share your requirements and preferred site visit schedule. Our team responds
                  directly from our Hyderabad studio.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#FFFDE8]/15 text-sm">
                <a
                  href={HUE_PIE_CONTACT.telHref}
                  className="flex items-center gap-3 hover:text-[#C9A97A] transition-colors"
                >
                  <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#C9A97A]" />
                  </span>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#FFFDE8]/65 block">
                      Phone / WhatsApp
                    </span>
                    <span className="font-medium">{HUE_PIE_CONTACT.phoneDisplay}</span>
                  </div>
                </a>

                <a
                  href={HUE_PIE_CONTACT.mailtoHref()}
                  className="flex items-center gap-3 hover:text-[#C9A97A] transition-colors"
                >
                  <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#C9A97A]" />
                  </span>
                  <div className="min-w-0">
                    <span className="text-[11px] uppercase tracking-wider text-[#FFFDE8]/65 block">
                      Email
                    </span>
                    <span className="font-medium break-all">{HUE_PIE_CONTACT.email}</span>
                  </div>
                </a>

                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-[#C9A97A]" />
                  </span>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#FFFDE8]/65 block">
                      Studio Address
                    </span>
                    <span className="leading-relaxed text-[#FFFDE8]/90 block">
                      {HUE_PIE_CONTACT.address}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Full SMTP Consultation Form */}
            <div className="lg:col-span-7 bg-[#FFFDE8] rounded-[30px] p-6 sm:p-10 border border-[#E3D9C6] shadow-xl">
              {contactSuccess ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#EFE6EE] flex items-center justify-center text-[#664465]">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#2B2230]">
                    Consultation Request Received
                  </h3>
                  <p className="text-sm text-[#6B5F6B] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{contactForm.name}</strong>. Your enquiry for{" "}
                    <strong>{contactForm.serviceVertical}</strong> has been dispatched via SMTP to{" "}
                    <strong>{HUE_PIE_CONTACT.email}</strong>. Our team will contact you at{" "}
                    <strong>{contactForm.phone}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setContactSuccess(false);
                      setContactForm({
                        name: "",
                        phone: "",
                        email: "",
                        serviceVertical: "Wall Design",
                        location: "",
                        requirements: "",
                        preferredVisitDetails: "Site Visit Requested — Flexible Dates",
                      });
                    }}
                    className="btn-secondary px-6 py-2.5 text-xs"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactFormSubmit} className="space-y-4">
                  <div className="mb-2">
                    <h3 className="font-serif text-2xl text-[#2B2230]">Request a Consultation</h3>
                    <p className="text-xs sm:text-sm text-[#6B5F6B] mt-1">
                      Complete the form below to send your brief directly to our team.
                    </p>
                  </div>

                  {contactError && (
                    <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-900 text-xs space-y-2">
                      <div className="flex items-start gap-2 font-semibold">
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <span>{contactError}</span>
                      </div>
                      <div className="flex flex-wrap gap-2 pl-6">
                        <a
                          href={HUE_PIE_CONTACT.whatsappHref(
                            `Hi Hue & Pie, Consultation request from ${contactForm.name} (${contactForm.phone}) for ${contactForm.serviceVertical} at ${contactForm.location || "my location"}: ${contactForm.requirements}`,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#25D366] text-white font-semibold"
                        >
                          <MessageSquare className="w-3.5 h-3.5" /> Send via WhatsApp
                        </a>
                        <a
                          href={HUE_PIE_CONTACT.mailtoHref(
                            `Consultation Request - ${contactForm.serviceVertical}`,
                          )}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#664465] text-white font-semibold"
                        >
                          <Mail className="w-3.5 h-3.5" /> Email Directly
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium uppercase tracking-wider text-[#6B5F6B]">
                        Name <span className="text-[#A9745B]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-[16px] border border-[#E3D9C6] bg-white text-sm text-[#2B2230] focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium uppercase tracking-wider text-[#6B5F6B]">
                        Phone Number <span className="text-[#A9745B]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-[16px] border border-[#E3D9C6] bg-white text-sm text-[#2B2230] focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium uppercase tracking-wider text-[#6B5F6B]">
                        Service Category
                      </label>
                      <select
                        value={contactForm.serviceVertical}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, serviceVertical: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-[16px] border border-[#E3D9C6] bg-white text-sm text-[#2B2230] focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
                      >
                        {[...SERVICE_VERTICAL_OPTIONS, "Complete Home Interiors"].map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium uppercase tracking-wider text-[#6B5F6B]">
                        Project Location
                      </label>
                      <input
                        type="text"
                        placeholder="Area / City (e.g. SR Nagar, Hyderabad)"
                        value={contactForm.location}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, location: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-[16px] border border-[#E3D9C6] bg-white text-sm text-[#2B2230] focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium uppercase tracking-wider text-[#6B5F6B]">
                        Email (Optional, for confirmation)
                      </label>
                      <input
                        type="email"
                        placeholder="you@example.com"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-[16px] border border-[#E3D9C6] bg-white text-sm text-[#2B2230] focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium uppercase tracking-wider text-[#6B5F6B]">
                        Preferred Site Visit / Consultation Details
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Weekdays after 4 PM / Site visit this weekend"
                        value={contactForm.preferredVisitDetails}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            preferredVisitDetails: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2.5 rounded-[16px] border border-[#E3D9C6] bg-white text-sm text-[#2B2230] focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium uppercase tracking-wider text-[#6B5F6B]">
                      Project Description
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Describe the rooms, surfaces, finishes, or design ideas you would like to discuss..."
                      value={contactForm.requirements}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, requirements: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-[16px] border border-[#E3D9C6] bg-white text-sm text-[#2B2230] focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <span className="text-[11px] text-[#6B5F6B]">
                      Delivered directly via SMTP to {HUE_PIE_CONTACT.email}.
                    </span>
                    <button
                      type="submit"
                      disabled={contactSubmitting}
                      className="btn-primary w-full sm:w-auto px-8 py-3 text-xs sm:text-sm disabled:opacity-60"
                    >
                      {contactSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Request...</span>
                        </>
                      ) : (
                        <>
                          <span>Request a Consultation</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />

      <ConsultationDialog
        open={consultationOpen}
        onOpenChange={setConsultationOpen}
        defaultService={consultationService}
        defaultStyle={consultationStyle}
      />

      {/* Floating WhatsApp, Call & Scroll to Top */}
      <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col gap-2.5 sm:gap-3 items-end">
        <a
          href={HUE_PIE_CONTACT.whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#25D366] text-white shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 ring-4 ring-[#25D366]/20 hover:ring-[#25D366]/40 cursor-pointer"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-white" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
          <span className="absolute right-full mr-3 px-3 py-1.5 rounded-xl bg-[#2B2230] text-[#FFFDE8] text-xs font-medium shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap hidden sm:inline-block">
            Chat on WhatsApp
          </span>
        </a>

        <a
          href={HUE_PIE_CONTACT.telHref}
          aria-label={`Call ${HUE_PIE_CONTACT.phoneDisplay}`}
          className="group relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#664465] text-[#FFFDE8] border border-[#C9A97A]/40 shadow-xl hover:bg-[#4F3150] hover:scale-105 active:scale-95 transition-all duration-300 ring-4 ring-[#664465]/20 hover:ring-[#664465]/40 cursor-pointer"
        >
          <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A97A]" />
          <span className="absolute right-full mr-3 px-3 py-1.5 rounded-xl bg-[#2B2230] text-[#FFFDE8] text-xs font-medium shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap hidden sm:inline-block">
            Call {HUE_PIE_CONTACT.phoneDisplay}
          </span>
        </a>

        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              type="button"
              onClick={scrollToTop}
              initial={{ opacity: 0, scale: 0.7, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 15 }}
              transition={{ duration: 0.25 }}
              aria-label="Scroll to top"
              className="group flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#FFFDE8] text-[#2B2230] border border-[#E3D9C6] shadow-xl hover:bg-[#664465] hover:text-[#FFFDE8] hover:border-[#664465] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:-translate-y-1" />
              <span className="absolute right-full mr-3 px-3 py-1.5 rounded-xl bg-[#2B2230] text-[#FFFDE8] text-xs font-medium shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap hidden sm:inline-block">
                Back to Top
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
