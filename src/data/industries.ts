/** INDUSTRIES SERVED — Reflexion */

import corporate from "@/assets/corporate-offices.png";
import commercial from "@/assets/commercial-buildings.png";
import healthcare from "@/assets/healthcare-education.png";
import residential from "@/assets/residential-projects.png";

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
      "Workspaces need a balance of openness, privacy and practicality. We provide glass applications that help teams create clear, contemporary and collaborative environments.",
    application:
      "Glass partitions • Workstation dividers • Lacquered glass wall panelling • Magnetic writing boards",
    image: corporate,
    alt: "Architectural glass solutions in a corporate office by Reflexion",
  },

  {
    name: "Commercial Buildings & Retail Spaces",
    description:
      "From customer-facing interiors to shared commercial areas, glass can help define spaces, introduce visual interest and support a polished finish.",
    application:
      "Glass partitions • Feature walls • Decorative glass • Canopies and selected architectural applications",
    image: commercial,
    alt: "Reflexion glass solutions for commercial buildings and retail spaces",
  },

  {
    name: "Healthcare & Educational Institutions",
    description:
      "These environments require solutions that suit their daily use, maintenance needs and layout. We coordinate glass applications around the specific project brief.",
    application:
      "Glass partitions • Writing boards • Wall panelling • Interior glazing",
    image: healthcare,
    alt: "Glass partitions installed in healthcare and educational facilities",
  },

  {
    name: "Residential Projects & Interior Designers",
    description:
      "We work with homeowners and design professionals to integrate glass into kitchens, wardrobes, bathrooms and feature areas with attention to finish and fit.",
    application:
      "Shower enclosures • LED mirrors • Kitchen and wardrobe shutters • Decorative glass",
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
