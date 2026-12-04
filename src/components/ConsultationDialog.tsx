import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { HUE_PIE_CONTACT } from "@/lib/contact-config";
import { submitEnquiryServerFn } from "@/lib/enquiry-server";

interface ConsultationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultService?: string;
  defaultStyle?: string;
}

const SERVICE_OPTIONS = [
  "Wall Design",
  "Ceiling Design",
  "Flooring Solutions",
  "Mirror Design",
  "Furnishings & Textures",
  "Complete Home Interiors",
  "Modular Kitchens",
  "Wardrobes & Storage",
];

export function ConsultationDialog({
  open,
  onOpenChange,
  defaultService = "",
  defaultStyle = "",
}: ConsultationDialogProps) {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    serviceVertical: defaultService || "Wall Design",
    preferredVisitDetails: "Site Visit Requested — Flexible Dates",
    requirements: "",
  });

  useEffect(() => {
    if (defaultService) {
      setFormData((prev) => ({ ...prev, serviceVertical: defaultService }));
    }
  }, [defaultService]);

  useEffect(() => {
    if (defaultStyle) {
      setFormData((prev) => ({
        ...prev,
        requirements: prev.requirements
          ? prev.requirements
          : `Interested in: ${defaultStyle}`,
      }));
    }
  }, [defaultStyle]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const result = await submitEnquiryServerFn({
        data: {
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          location: formData.location,
          serviceVertical: formData.serviceVertical,
          preferredVisitDetails: formData.preferredVisitDetails,
          requirements: formData.requirements,
          sourceWebsite: "Hue & Pie Main Portfolio Website (Modal)",
        },
      });

      if (result.ok) {
        setSubmitted(true);
      } else {
        setErrorMessage(
          result.error ||
            "Could not deliver your enquiry via email right now. Please try WhatsApp or call us directly.",
        );
      }
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Network or server error while sending enquiry. Please use WhatsApp or direct phone below.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorMessage(null);
    onOpenChange(false);
  };

  const whatsappText = `Hi Hue & Pie, I would like to request a consultation.\nService: ${formData.serviceVertical}\nName: ${formData.name || "Not provided"}\nPhone: ${formData.phone || "Not provided"}\nLocation: ${formData.location || "Hyderabad"}\nVisit Preference: ${formData.preferredVisitDetails}\nRequirements: ${formData.requirements || "Looking to discuss my project."}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[92vh] overflow-y-auto p-0 border border-[#E3D9C6] rounded-[26px] bg-[#FFFDE8] text-[#2B2230] shadow-2xl">
        <div className="relative p-5 sm:p-9 bg-gradient-to-b from-[#EFE6EE]/60 to-[#FFFDE8]">
          <DialogHeader className="space-y-2 text-left pr-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFE6EE] border border-[#664465]/20 text-[#664465] text-xs font-medium w-fit">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A97A]" />
              <span>Request a Consultation</span>
            </div>
            <DialogTitle className="font-serif text-2xl sm:text-3xl text-[#2B2230] font-normal leading-tight">
              Start Your Project with{" "}
              <span className="text-[#664465] italic font-serif">Hue &amp; Pie</span>
            </DialogTitle>
            <DialogDescription className="text-sm text-[#6B5F6B] leading-relaxed">
              Share your contact details and project requirements. Our team will connect with you to
              discuss materials, arrange a site visit, and prepare a tailored quotation.
            </DialogDescription>
          </DialogHeader>

          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#EFE6EE] flex items-center justify-center text-[#664465]">
                <CheckCircle2 className="w-10 h-10 text-[#664465]" />
              </div>
              <h3 className="text-2xl font-serif text-[#2B2230]">
                Thank you, {formData.name}!
              </h3>
              <p className="text-sm text-[#6B5F6B] max-w-md mx-auto leading-relaxed">
                Your consultation request has been sent to our studio at{" "}
                <strong className="text-[#2B2230]">{HUE_PIE_CONTACT.email}</strong>. Our team will
                reach out on <strong className="text-[#2B2230]">{formData.phone}</strong>.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={HUE_PIE_CONTACT.whatsappHref(whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#664465] text-[#FFFDE8] text-xs font-medium hover:bg-[#4F3150] transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Message on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 rounded-full border border-[#E3D9C6] text-xs font-medium text-[#2B2230] hover:bg-[#F3ECDD] transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {errorMessage && (
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-900 text-xs space-y-2">
                  <div className="flex items-start gap-2 font-semibold">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 pl-6 pt-1">
                    <a
                      href={HUE_PIE_CONTACT.whatsappHref(whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#25D366] text-white font-semibold"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Send via WhatsApp
                    </a>
                    <a
                      href={HUE_PIE_CONTACT.telHref}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#664465] text-white font-semibold"
                    >
                      <Phone className="w-3.5 h-3.5" /> Call {HUE_PIE_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium uppercase tracking-wider text-[#6B5F6B]">
                    Full Name <span className="text-[#A9745B]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-[16px] border border-[#E3D9C6] bg-white text-sm text-[#2B2230] placeholder:text-[#6B5F6B]/50 focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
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
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-[16px] border border-[#E3D9C6] bg-white text-sm text-[#2B2230] placeholder:text-[#6B5F6B]/50 focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium uppercase tracking-wider text-[#6B5F6B]">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-[16px] border border-[#E3D9C6] bg-white text-sm text-[#2B2230] placeholder:text-[#6B5F6B]/50 focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium uppercase tracking-wider text-[#6B5F6B]">
                    Project Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. SR Nagar, Hyderabad"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-[16px] border border-[#E3D9C6] bg-white text-sm text-[#2B2230] placeholder:text-[#6B5F6B]/50 focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium uppercase tracking-wider text-[#6B5F6B]">
                    Service Category
                  </label>
                  <select
                    value={formData.serviceVertical}
                    onChange={(e) =>
                      setFormData({ ...formData, serviceVertical: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-[16px] border border-[#E3D9C6] bg-white text-sm text-[#2B2230] focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
                  >
                    {formData.serviceVertical &&
                      !SERVICE_OPTIONS.includes(formData.serviceVertical) && (
                        <option value={formData.serviceVertical}>
                          {formData.serviceVertical}
                        </option>
                      )}
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium uppercase tracking-wider text-[#6B5F6B]">
                    Site Visit / Consultation Preference
                  </label>
                  <select
                    value={formData.preferredVisitDetails}
                    onChange={(e) =>
                      setFormData({ ...formData, preferredVisitDetails: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-[16px] border border-[#E3D9C6] bg-white text-sm text-[#2B2230] focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
                  >
                    <option value="Site Visit Requested — Flexible Dates">
                      Site Visit — Flexible Dates
                    </option>
                    <option value="Site Visit — This Week">Site Visit — This Week</option>
                    <option value="Phone / Studio Consultation First">
                      Phone / Studio Consultation First
                    </option>
                    <option value="Weekend Visit Preferred">Weekend Visit Preferred</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium uppercase tracking-wider text-[#6B5F6B]">
                  Project Requirements (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your rooms, surfaces, finishes, or design ideas..."
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-[16px] border border-[#E3D9C6] bg-white text-sm text-[#2B2230] placeholder:text-[#6B5F6B]/50 focus:outline-none focus:ring-2 focus:ring-[#664465]/40"
                />
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#E3D9C6]/80">
                <span className="text-[11px] text-[#6B5F6B]">
                  Sent directly to {HUE_PIE_CONTACT.email}. Your details stay private.
                </span>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full sm:w-auto text-xs py-3 px-8 disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Sending Enquiry...</span>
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
      </DialogContent>
    </Dialog>
  );
}
