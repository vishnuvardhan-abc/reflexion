/** INDUSTRIES SERVED — from the Reflexion company profile. Edit here. */
import corporate from "@/assets/industry-corporate.jpg";
import hospitality from "@/assets/industry-hospitality.jpg";
import healthcare from "@/assets/industry-healthcare.jpg";
import residential from "@/assets/industry-residential.jpg";

export type Industry = {
  name: string;
  description: string;
  application: string;
  image: string;
  alt: string;
};

export const industries: Industry[] = [
  {
    name: "Corporate Offices & IT Parks",
    description:
      "Workplaces that need open, collaborative floor plates without losing privacy or a premium finish.",
    application:
      "Glass partitions, workstation dividers, back painted wall panelling and magnetic writing boards.",
    image: corporate,
    alt: "Architectural glass solutions in a corporate office by Reflexion",
  },
  {
    name: "Commercial Buildings & Retail Spaces",
    description:
      "Commercial developments and retail interiors where glass shapes the first impression.",
    application:
      "Glass ceilings, canopy works, decorative glass and feature wall cladding.",
    image: hospitality,
    alt: "Reflexion glass canopy and panelling at a commercial building entrance",
  },
  {
    name: "Healthcare & Educational Institutions",
    description:
      "Hospitals, clinics and campuses that need durable, easy-to-maintain glass installations.",
    application:
      "Glass partitions, magnetic writing boards for training rooms and hygienic wall panelling.",
    image: healthcare,
    alt: "Glass partitions installed in a healthcare facility by Reflexion",
  },
  {
    name: "Residential Projects & Interior Designers",
    description:
      "Homes, developers, architects and interior designers looking for precise, design-led glass work.",
    application:
      "Shower cubicles, LED mirrors, kitchen and wardrobe shutters and decorative glass.",
    image: residential,
    alt: "Reflexion glass products in a modern residential interior",
  },
];

/** Full list exactly as stated in the company profile. */
export const industryList = [
  "Corporate Offices",
  "Information Technology Parks",
  "Commercial Buildings",
  "Educational Institutions",
  "Hospitality & Hotels",
  "Healthcare Facilities",
  "Retail Spaces",
  "Residential Projects",
  "Architects & Interior Designers",
  "Builders & Developers",
];
