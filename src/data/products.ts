/**
 * PRODUCT CATALOGUE — edit / add / remove products here.
 * Replace the imported images with your own files in src/assets.
 */
import shower from "@/assets/product-shower.jpg";
import ledMirror from "@/assets/product-led-mirror.jpg";
import kitchen from "@/assets/product-kitchen.jpg";
import partition from "@/assets/product-partition.jpg";
import backpainted from "@/assets/product-backpainted.jpg";
import decorative from "@/assets/product-decorative.jpg";

export type Product = {
  slug: string;
  name: string;
  category: "Residential" | "Commercial";
  short: string;
  detail: string;
  features: string[];
  applications: string[];
  specs: { label: string; value: string }[];
  image: string;
  /** Optional extra gallery images. Add more paths here and the detail page shows a gallery. */
  images?: string[];
  alt: string;

};

export const products: Product[] = [


  {
    slug: "glass-partitions",
    name: "Glass Partitions & Workstation Dividers",
    category: "Commercial",
    short:
      "Create defined, light-filled workspaces with glass partition systems and workstation dividers suited to the layout and use of the office.",
    detail:
      "Reflexion designs, fabricates and installs office glass partition systems and workstation dividers that open up floor plates while keeping acoustic and visual privacy where it matters.",
    features: [
      "Office partition systems",
      "Workstation privacy dividers",
      "End-to-end project execution",
      "Dedicated installation team",
    ],
    applications: ["Corporate offices", "IT parks", "Co-working spaces", "Institutions"],
    specs: [
      { label: "System", value: "Partitions / workstation dividers" },
      { label: "Glass options", value: "Clear, frosted, film-applied" },
      { label: "Delivery", value: "Supply and installation" },
      { label: "Sizing", value: "Project specific" },
    ],
    image: partition,
    alt: "Reflexion glass partitions installed in a modern corporate office",
  },
  {
    slug: "lacquered-glass-wall-panelling",
    name: "Lacquered Glass Wall Panelling",
    category: "Commercial",
    short:
      "Bring colour and a smooth, refined finish to feature walls, reception areas, offices and other interior spaces.",
    detail:
      "Back painted glass panelling gives reception walls, boardrooms and executive cabins a seamless, premium surface. Reflexion supplies and installs panelling using genuine Saint-Gobain lacquered glass.",
    features: [
      "Seamless premium wall cladding",
      "Saint-Gobain lacquered glass",
      "Wide colour selection",
      "Professional installation",
    ],
    applications: ["Reception areas", "Conference rooms", "Executive cabins", "Feature walls"],
    specs: [
      { label: "Product", value: "Back painted / lacquered glass" },
      { label: "Colours", value: "Saint-Gobain range" },
      { label: "Sizing", value: "Cut to site dimensions" },
      { label: "Delivery", value: "Supply and installation" },
    ],
    image: backpainted,
    alt: "Back painted glass wall panelling in an office reception by Reflexion",
  },


  {
    slug: "shower-enclosure",
    name: "Shower Enclosure",
    category: "Residential",
    short:
      "Complete the bathroom with clean-lined shower enclosures designed around the available space and preferred configuration.",
    detail:
      "Reflexion shower cubicles are fabricated and installed to suit your bathroom layout, combining toughened glass with precise hardware for a clean, durable enclosure. Every unit is measured on site and finished by our own installation team.",
    features: [
      "Frameless and framed configurations",
      "Toughened glass with polished edges",
      "Site measurement and custom sizing",
      "Installed by Reflexion's in-house team",
    ],
    applications: ["Residential bathrooms", "Hotel guest rooms", "Serviced apartments"],
    specs: [
      { label: "Configuration", value: "Frameless / Framed" },
      { label: "Glass type", value: "Toughened glass" },
      { label: "Sizing", value: "Made to measure" },
      { label: "Finish options", value: "Clear, frosted, tinted" },
    ],
    image: shower,
    alt: "Frameless toughened glass shower cubicle by Reflexion glass manufacturer",
  },
  {
    slug: "led-mirrors",
    name: "LED Mirrors",
    category: "Residential",
    short:
      "Add practical lighting and a considered focal point with custom LED mirrors made to suit the size and style of the space.",
    detail:
      "Reflexion designs and manufactures premium LED mirrors in-house, with customisation options for size, lighting and functionality. Each mirror is built to the dimensions and light profile a project requires.",
    features: [
      "Manufactured in-house by Reflexion",
      "Custom size, lighting and functionality",
      "Suitable for residential and commercial use",
      "Consistent finish and quality control",
    ],
    applications: ["Bathrooms and powder rooms", "Hotels", "Salons", "Corporate washrooms"],
    specs: [
      { label: "Manufacturing", value: "In-house" },
      { label: "Sizing", value: "Fully customisable" },
      { label: "Lighting", value: "Custom LED configuration" },
      { label: "Shapes", value: "Made to requirement" },
    ],
    image: ledMirror,
    alt: "Custom backlit LED mirror manufactured in-house by Reflexion",
  },
  {
    slug: "kitchen-wardrobe-shutters",
    name: "Kitchen & Wardrobe Glass Shutters",
    category: "Residential",
    short:
      "Create a contemporary finish for kitchens and wardrobes with glass shutter options coordinated to the interior design.",
    detail:
      "As an Authorized Saint-Gobain Dealer for Lacquered Glass, Reflexion supplies and fits contemporary glass shutters for modular kitchens and wardrobes — durable, easy to maintain and available in a wide range of finishes.",
    features: [
      "Genuine Saint-Gobain lacquered glass",
      "Decorative and printed finishes available",
      "Made to modular kitchen and wardrobe sizes",
      "Durable, easy-to-clean surfaces",
    ],
    applications: ["Modular kitchens", "Wardrobes", "Storage and utility units"],
    specs: [
      { label: "Material", value: "Saint-Gobain lacquered glass" },
      { label: "Sizing", value: "Made to measure" },
      { label: "Finishes", value: "Lacquered, decorative, printed" },
      { label: "Application", value: "Kitchen & wardrobe shutters" },
    ],
    image: kitchen,
    alt: "Modular kitchen with lacquered glass shutters supplied by Reflexion",
  },
  {
    slug: "decorative-designer-glass",
    name: "Decorative & Designer Glass",
    category: "Residential",
    short:
      "Introduce texture, pattern or a distinctive visual feature through customised decorative glass applications.",
    detail:
      "Our decorative glass work covers printed, textured and artistic applications developed in-house using advanced processing and finishing techniques, tailored to each client's design intent.",
    features: [
      "Printed, textured and artistic finishes",
      "Developed in-house",
      "Advanced processing and finishing",
      "Design-led customisation",
    ],
    applications: ["Feature walls", "Partitions", "Doors and shutters", "Retail interiors"],
    specs: [
      { label: "Techniques", value: "Printing, texturing, finishing" },
      { label: "Customisation", value: "Design specific" },
      { label: "Production", value: "In-house" },
      { label: "Sizing", value: "Made to measure" },
    ],
    image: decorative,
    alt: "Decorative textured designer glass panel produced by Reflexion",
  },


];

/**
 * Additional commercial solutions shown below the main product catalogue.
 * These reuse the existing catalogue image imports as starter images.
 * Replace them with dedicated images when those assets are available.
 */
export const otherCommercialSolutions = [
  {
    name: "Magnetic Writing Boards",
    description:
      "Glass writing surfaces ideal for meeting rooms, training centers and educational institutions.",
    image: backpainted,
    alt: "Glass surface suitable for a magnetic glass writing board",
  },
  {
    name: "Glass Ceilings",
    description:
      "Architectural glass ceiling applications planned around the design and site requirements",
    image: decorative,  
    alt: "Decorative architectural glass suitable for ceiling applications",
  },
  {
    name: "Canopy Works",
    description:
      "Structural glass canopy systems for suitable commercial and residential entrances.",
    image: partition,
    alt: "Architectural glass installation representing a glass canopy solution",
  },
];
