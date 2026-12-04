/**
 * Verified Hue & Pie business contact information.
 * Shared across headers, footers, consultation modals, and email templates.
 */
export const HUE_PIE_CONTACT = {
  brandName: "Hue & Pie",
  tagline: "Interiors, Your Way.",
  legalName: "Hue & Pie",
  email: "praveengorla150@gmail.com",
  phoneDisplay: "+91 86391 91907",
  phoneRaw: "+918639191907",
  whatsappNumber: "918639191907",
  address: "302N, Sai Sadan Apartments, Sidharth Nagar, SR Nagar, Hyderabad, Telangana 500038, India",
  addressShort: "Sidharth Nagar, SR Nagar, Hyderabad, Telangana 500038",
  whatsappHref: (message?: string) => {
    const defaultMsg =
      "Hi Hue & Pie, I would like to discuss an interior design requirement.";
    return `https://wa.me/918639191907?text=${encodeURIComponent(message || defaultMsg)}`;
  },
  telHref: "tel:+918639191907",
  mailtoHref: (subject?: string) =>
    `mailto:praveengorla150@gmail.com${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`,
} as const;
