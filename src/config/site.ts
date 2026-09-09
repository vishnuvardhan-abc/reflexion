/**
 * ============================================================
 * CENTRAL COMPANY CONFIGURATION — EDIT EVERYTHING HERE
 * ------------------------------------------------------------
 * Company name, contact details, WhatsApp number and social
 * links live in this single file. Change them once and the
 * whole website updates.
 * ============================================================
 */

export const site = {
  brand: "REFLEXION",
  legalName: "Reflexion",
  tagline: "Premium Architectural Glass & Interior Glass Solutions",
  since: 2007,
  motto: "Transforming Spaces Through Glass Since 2007",

  // --- CONTACT DETAILS (from company profile) ---
  phones: ["9704182432", "7330882240"],
  email: "Reflexionhyd@gmail.com",
  address: {
    line1: "D16, Survey No 29, Road No 74, Phase IV",
    line2: "IDA Jeedimetla, Medchal-Malkajgiri",
    city: "Hyderabad",
    postalCode: "500055",
    state: "Telangana",
    country: "India",
  },
  // Business hours are NOT in the company profile — placeholder, edit as needed.
  businessHours: "Monday – Saturday (please call to confirm timings)",

  // --- WHATSAPP (single source of truth) ---
  // International format, digits only. Edit the number here only.
  whatsappNumber: "917330882240",
  whatsappDefaultMessage:
    "Hello Reflexion, I would like to know more about your glass products and solutions.",

  // --- SOCIAL MEDIA ---
  // No social profiles were provided in the company profile.
  // Add them here and they will appear in the footer automatically.
  social: [] as { label: string; href: string }[],
};

export function whatsappLink(message: string = site.whatsappDefaultMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.postalCode}, ${site.address.state}`;
