import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { HUE_PIE_CONTACT } from "@/lib/contact-config";
import { VERTICAL_LINKS } from "@/lib/ecosystem-config";

export function SiteFooter() {
  return (
    <footer className="bg-[#664465] text-[#FFFDE8] py-14 border-t border-[#FFFDE8]/10" id="footer">
      <div className="section-wrap grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
        <div>
          <div className="wordmark mb-3 items-start">
            <span className="wordmark-name text-[#FFFDE8] tracking-tight">Hue &amp; Pie</span>
            <span className="wordmark-tagline">Interiors, Your Way.</span>
          </div>
          <p className="text-sm text-[#FFFDE8]/80 leading-relaxed">
            Interior design and home-improvement solutions across architectural walls, ceilings,
            flooring, mirrors, and bespoke furnishings.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#C9A97A] mb-3">
            Our Design Studios
          </h4>
          <ul className="text-sm text-[#FFFDE8]/85 space-y-2">
            {VERTICAL_LINKS.map((vertical) => (
              <li key={vertical.id}>
                <a
                  href={vertical.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C9A97A] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>{vertical.title}</span>
                  <ExternalLink className="w-3 h-3 opacity-75" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#C9A97A] mb-3">
            Quick Links
          </h4>
          <ul className="text-sm text-[#FFFDE8]/85 space-y-2">
            <li>
              <Link to="/" className="hover:text-[#C9A97A] transition-colors">
                Home
              </Link>
            </li>
            <li>
              <a href="/#projects" className="hover:text-[#C9A97A] transition-colors">
                Selected Works
              </a>
            </li>
            <li>
              <Link to="/about" className="hover:text-[#C9A97A] transition-colors">
                The Practice
              </Link>
            </li>
            <li>
              <a href="/#estimate" className="hover:text-[#C9A97A] transition-colors">
                Price Calculator
              </a>
            </li>
            <li>
              <a href="/#services" className="hover:text-[#C9A97A] transition-colors">
                Our Design Services
              </a>
            </li>
            <li>
              <a href="/#contact" className="hover:text-[#C9A97A] transition-colors">
                Request a Consultation
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#C9A97A] mb-3">
            Direct Contact
          </h4>
          <div className="text-sm text-[#FFFDE8]/85 space-y-3">
            <a
              href={HUE_PIE_CONTACT.telHref}
              className="flex items-center gap-2.5 hover:text-[#C9A97A] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#C9A97A] shrink-0" />
              <span>{HUE_PIE_CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={HUE_PIE_CONTACT.mailtoHref()}
              className="flex items-center gap-2.5 hover:text-[#C9A97A] transition-colors break-all"
            >
              <Mail className="w-4 h-4 text-[#C9A97A] shrink-0" />
              <span>{HUE_PIE_CONTACT.email}</span>
            </a>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C9A97A] shrink-0 mt-1" />
              <span className="leading-relaxed">{HUE_PIE_CONTACT.address}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="section-wrap pt-6 border-t border-[#FFFDE8]/10 flex flex-col sm:flex-row items-center justify-between text-sm text-[#FFFDE8]/75 gap-2">
        <span>&copy; {new Date().getFullYear()} Hue &amp; Pie. All rights reserved.</span>
        <span>Interiors, Your Way.</span>
      </div>
    </footer>
  );
}
