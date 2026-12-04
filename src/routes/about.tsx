import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Phone, Mail, MapPin, Check, ExternalLink } from "lucide-react";

import livingLuxuryImage from "@/assets/hue-pie-living-luxury.jpg";
import livingRoomImage from "@/assets/hue-pie-living-room.jpg";
import bedroomImage from "@/assets/hue-pie-bedroom.jpg";
import scandinavianImage from "@/assets/hue-pie-scandinavian-warm.jpg";
import wardrobeImage from "@/assets/hue-pie-wardrobe-suite.jpg";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ConsultationDialog } from "@/components/ConsultationDialog";
import { HUE_PIE_CONTACT } from "@/lib/contact-config";
import { VERTICAL_LINKS } from "@/lib/ecosystem-config";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Hue & Pie | Interior & Home-Improvement Solutions" },
      {
        name: "description",
        content:
          "Hue & Pie brings together wall, ceiling, flooring, mirror, and furnishings design through personalised consultation and site-specific planning.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const [consultationOpen, setConsultationOpen] = useState(false);

  return (
    <div className="bg-[#FFFDE8] text-[#2B2230] min-h-screen font-sans antialiased">
      <SiteHeader activePage="about" onOpenConsultation={() => setConsultationOpen(true)} />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#664465]" style={{ minHeight: "52vh" }}>
          <img
            src={livingLuxuryImage}
            alt="Hue & Pie interior architectural space"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(102,68,101,0.6) 0%, rgba(102,68,101,0.95) 100%)",
            }}
          />
          <div className="relative section-wrap flex flex-col justify-end py-20 pt-36" style={{ zIndex: 2 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-2xl"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A97A] block mb-4">
                Hue &amp; Pie &middot; Hyderabad, India
              </span>
              <h1
                className="font-serif font-normal text-[#FFFDE8] leading-[1.1] tracking-tight mb-5"
                style={{ fontSize: "clamp(32px, 4.5vw, 58px)" }}
              >
                About Hue &amp; Pie
              </h1>
              <p className="text-base sm:text-xl text-[#FFFDE8]/85 leading-relaxed max-w-xl">
                An interior design and home-improvement solutions company uniting specialised design studios under one established brand.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Who We Are */}
        <section className="section-wrap py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="eyebrow block mb-3">Our Practice</span>
              <h2 className="section-title text-[#2B2230] mb-5">
                Coordinated interior solutions designed around your space.
              </h2>
              <p className="text-base sm:text-lg text-[#6B5F6B] leading-relaxed mb-5">
                Rather than coordinating separate vendors for walls, ceilings, flooring, mirrors, and soft furnishings, Hue &amp; Pie brings specialist studios together with one consistent design approach.
              </p>
              <p className="text-base sm:text-lg text-[#6B5F6B] leading-relaxed">
                Every enquiry begins with understanding your space, reviewing curated design options, arranging a site visit, and providing a tailored quotation matched to your scope and budget.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-[24px] overflow-hidden shadow-xl"
              style={{ aspectRatio: "4/3" }}
            >
              <img
                src={livingRoomImage}
                alt="Hue & Pie interior design"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </section>

        {/* Specialised Studios Strip */}
        <section className="bg-[#664465] py-14 sm:py-16">
          <div className="section-wrap">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A97A] block mb-2">
                Connected Design Studios
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#FFFDE8] font-normal">
                Our Four Specialised Studios
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {VERTICAL_LINKS.map((v) => (
                <a
                  key={v.id}
                  href={v.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-6 rounded-[22px] bg-[#FFFDE8] text-[#2B2230] border border-[#E3D9C6] hover:border-[#C9A97A] transition-all flex flex-col justify-between gap-4 shadow-md hover:-translate-y-1"
                >
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#2B2230] mb-1.5">
                      {v.title}
                    </h3>
                    <p className="text-xs text-[#6B5F6B] leading-relaxed">{v.shortLabel}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#664465]">
                    <span>{v.buttonLabel}</span>
                    <ExternalLink size={13} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Our Approach */}
        <section className="section-wrap py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-[24px] overflow-hidden shadow-xl order-2 lg:order-1"
              style={{ aspectRatio: "4/3" }}
            >
              <img
                src={bedroomImage}
                alt="Hue & Pie bedroom interior design"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="order-1 lg:order-2"
            >
              <span className="eyebrow block mb-3">Why Choose Hue &amp; Pie</span>
              <h2 className="section-title text-[#2B2230] mb-5">
                Personalised consultation from design discovery to site quotation.
              </h2>
              <ul className="space-y-4">
                {[
                  "Multiple interior solution categories under one company",
                  "Personalised design assistance tailored to your home",
                  "Professional project consultation before work begins",
                  "Curated material and finish options for every room",
                  "On-site visits and detailed requirement discussions",
                  "Flexible solutions tailored to different budgets",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#664465]/10 text-[#664465] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </span>
                    <span className="text-base text-[#2B2230]">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Studio Location */}
        <section className="bg-[#F3ECDD]/50 border-y border-[#E3D9C6] py-16 sm:py-20">
          <div className="section-wrap">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <span className="eyebrow block mb-3">Visit or Connect</span>
                <h2 className="section-title text-[#2B2230] mb-5">
                  Hyderabad Studio &amp; Direct Contact
                </h2>
                <p className="text-base sm:text-lg text-[#6B5F6B] leading-relaxed mb-8">
                  Reach out directly by phone, email, or consultation request to discuss your wall, ceiling, flooring, mirror, or furnishings requirements.
                </p>
                <div className="space-y-4 bg-[#FFFDE8] p-6 rounded-[22px] border border-[#E3D9C6]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#664465] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#664465] block mb-1">
                        Studio Address
                      </span>
                      <span className="text-sm text-[#2B2230]">{HUE_PIE_CONTACT.address}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pt-3 border-t border-[#E3D9C6]">
                    <Phone className="w-5 h-5 text-[#664465] shrink-0" />
                    <a href={HUE_PIE_CONTACT.telHref} className="text-sm font-medium text-[#2B2230] hover:text-[#664465]">
                      {HUE_PIE_CONTACT.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 pt-3 border-t border-[#E3D9C6]">
                    <Mail className="w-5 h-5 text-[#664465] shrink-0" />
                    <a href={HUE_PIE_CONTACT.mailtoHref()} className="text-sm font-medium text-[#2B2230] hover:text-[#664465]">
                      {HUE_PIE_CONTACT.email}
                    </a>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="rounded-[24px] overflow-hidden shadow-xl"
                style={{ aspectRatio: "4/3" }}
              >
                <img
                  src={scandinavianImage}
                  alt="Hue & Pie natural warm interior space"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Card */}
        <section className="section-wrap py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[32px] overflow-hidden relative"
            style={{ minHeight: "340px" }}
          >
            <img
              src={wardrobeImage}
              alt="Hue & Pie architectural interior"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(43,34,48,0.95) 0%, rgba(43,34,48,0.82) 55%, rgba(43,34,48,0.35) 100%)",
              }}
            />
            <div className="relative p-8 sm:p-16 flex flex-col justify-center max-w-lg" style={{ zIndex: 2, minHeight: "340px" }}>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A97A] block mb-4">
                Start a Conversation
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#FFFDE8] leading-tight mb-5">
                Let's design your space together.
              </h2>
              <p className="text-base text-[#FFFDE8]/80 leading-relaxed mb-8">
                Request a consultation with our team to explore designs, materials, and a site visit tailored to your project.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => setConsultationOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#C9A97A] text-[#FFFDE8] font-semibold text-xs hover:bg-[#B8935F] transition-all cursor-pointer shadow-md"
                >
                  Request a Consultation
                  <ArrowUpRight size={16} />
                </button>
                <a
                  href={HUE_PIE_CONTACT.telHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#FFFDE8]/30 text-[#FFFDE8] font-semibold text-xs hover:bg-[#FFFDE8]/10 transition-all"
                >
                  <Phone size={15} />
                  Call {HUE_PIE_CONTACT.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <SiteFooter />

      <ConsultationDialog
        open={consultationOpen}
        onOpenChange={setConsultationOpen}
        defaultService=""
        defaultStyle=""
      />
    </div>
  );
}
