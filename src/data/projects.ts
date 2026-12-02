/**
 * PROJECT PORTFOLIO — example completed projects.
 * Each project is matched to the Reflexion product it features and reuses
 * the catalogue photography as its project reference image.
 */
import partition from "@/assets/product-partition.jpg";
import backpainted from "@/assets/product-backpainted.jpg";
import shower from "@/assets/product-shower.jpg";
import ledMirror from "@/assets/product-led-mirror.jpg";

import corporateContext from "@/assets/industry-corporate.jpg";
import commercialContext from "@/assets/commercial-buildings.png";
import hospitalityContext from "@/assets/industry-hospitality.jpg";

export type Project = {
  slug: string;
  name: string;
  sector: string;
  location: string;
  year: string;
  summary: string;
  detail: string;
  features: string[];
  applications: string[];
  specs: { label: string; value: string }[];
  image: string;
  /** Additional gallery images shown after the main project image. */
  images?: string[];
  alt: string;
};

export const projects: Project[] = [
  {
    slug: "hitech-city-office-partitions",
    name: "Hi-Tech City Office Partitions",
    sector: "Corporate Offices & IT Parks",
    location: "Hyderabad",
    year: "2024",
    summary:
      "A light-filled workplace at Hi-Tech City, delivered with glass partitions and workstation dividers that keep teams connected without giving up privacy.",
    detail:
      "Reflexion handled the complete partition package across two floors — site measurement, system selection, fabrication and installation. Frosted bands were added to meeting-room panels for visual privacy, while the remaining clear glazing carries daylight deep into the floor plate.",
    features: [
      "Two-floor glass partition package",
      "Workstation dividers for open floor plates",
      "Frosted film bands on meeting rooms",
      "Measured, fabricated and installed by Reflexion",
    ],
    applications: ["Corporate offices", "IT parks", "Co-working spaces", "Meeting rooms"],
    specs: [
      { label: "Sector", value: "Corporate Offices & IT Parks" },
      { label: "Location", value: "Hyderabad" },
      { label: "Completed", value: "2024" },
      { label: "Products used", value: "Glass Partitions & Workstation Dividers" },
      { label: "Scope", value: "Supply and installation" },
    ],
    image: partition,
    images: [corporateContext],
    alt: "Glass partitions and workstation dividers installed in a corporate office by Reflexion",
  },

  {
    slug: "atrium-reception-feature-wall",
    name: "Atrium Reception Feature Wall",
    sector: "Commercial Buildings & Retail Spaces",
    location: "Bengaluru",
    year: "2023",
    summary:
      "A seamless back-painted glass wall that gives this commercial atrium a calm, premium first impression.",
    detail:
      "Working with the interior team, Reflexion supplied and installed large-format lacquered glass panels around the reception desk and lift lobby. Panel joints were aligned to the wall grid so the surface reads as one continuous finish from the entrance.",
    features: [
      "Large-format lacquered glass panels",
      "Joint alignment to the wall grid",
      "Colour matched to the interior palette",
      "Professional site installation",
    ],
    applications: ["Reception areas", "Lift lobbies", "Feature walls", "Conference rooms"],
    specs: [
      { label: "Sector", value: "Commercial Buildings & Retail Spaces" },
      { label: "Location", value: "Bengaluru" },
      { label: "Completed", value: "2023" },
      { label: "Products used", value: "Lacquered Glass Wall Panelling" },
      { label: "Scope", value: "Supply and installation" },
    ],
    image: backpainted,
    images: [commercialContext],
    alt: "Lacquered glass wall panelling installed in a commercial reception by Reflexion",
  },

  {
    slug: "coastal-hotel-shower-enclosures",
    name: "Coastal Hotel Shower Enclosures",
    sector: "Hospitality & Hotels",
    location: "Goa",
    year: "2024",
    summary:
      "Frameless shower enclosures across a coastal hotel's guest rooms and suites, measured to suit each bathroom layout.",
    detail:
      "Reflexion fabricated toughened glass enclosures for a full guest-room refresh, with polished edges and hardware selected for daily housekeeping use. Each unit was site-measured before fabrication so the finished screens sit cleanly against the existing tile work.",
    features: [
      "Frameless toughened glass screens",
      "Site-measured for every room type",
      "Polished edges and durable hardware",
      "Installed by Reflexion's in-house team",
    ],
    applications: ["Hotel guest rooms", "Suites", "Serviced apartments", "Residential bathrooms"],
    specs: [
      { label: "Sector", value: "Hospitality & Hotels" },
      { label: "Location", value: "Goa" },
      { label: "Completed", value: "2024" },
      { label: "Products used", value: "Shower Enclosure" },
      { label: "Scope", value: "Made to measure, supply and installation" },
    ],
    image: shower,
    images: [hospitalityContext],
    alt: "Frameless glass shower enclosure installed in a hotel bathroom by Reflexion",
  },

  {
    slug: "boutique-hotel-led-mirrors",
    name: "Boutique Hotel LED Mirrors",
    sector: "Hospitality & Hotels",
    location: "Jaipur",
    year: "2023",
    summary:
      "Custom backlit mirrors manufactured in-house for a boutique hotel's guest bathrooms and dressing areas.",
    detail:
      "The design called for a warm, even light around each mirror. Reflexion built the mirrors to the specified dimensions with a custom LED profile, then coordinated delivery with the joinery schedule so installation stayed on programme.",
    features: [
      "Manufactured in-house by Reflexion",
      "Custom sizes for two room categories",
      "Warm-white LED lighting profile",
      "Coordinated delivery and installation",
    ],
    applications: ["Hotel bathrooms", "Dressing areas", "Salons", "Corporate washrooms"],
    specs: [
      { label: "Sector", value: "Hospitality & Hotels" },
      { label: "Location", value: "Jaipur" },
      { label: "Completed", value: "2023" },
      { label: "Products used", value: "LED Mirrors" },
      { label: "Scope", value: "Custom manufacture and installation" },
    ],
    image: ledMirror,
    images: [hospitalityContext],
    alt: "Custom backlit LED mirror manufactured and installed by Reflexion in a boutique hotel",
  },
];

export const projectTypes = [
  "Corporate Office Fit-Outs",
  "Reception & Feature Walls",
  "Hotel Bathroom Fit-Outs",
  "Hospitality Mirrors",
  "Residential Kitchens & Wardrobes",
  "Retail Feature Glass",
];
