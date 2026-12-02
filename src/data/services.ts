/** SERVICES — from the Reflexion company profile. Edit here. */
import decorative from "@/assets/product-decorative.jpg";
import ledMirror from "@/assets/product-led-mirror.jpg";
import backpainted from "@/assets/product-backpainted.jpg";
import partition from "@/assets/product-partition.jpg";
import service from "@/assets/client-service.png";

export type Service = {
  slug: string;
  name: string;
  short: string;
  detail: string;
  applications: string[];
  image: string;
  alt: string;
  icon: "sparkles" | "lightbulb" | "layers" | "hardhat";
};

export const services: Service[] = [



  {
    slug: "our-services",
    name: "Our Services",
    short:
      "We bring design support, material selection, custom fabrication and on-site installation together to help deliver glass solutions that fit the project, the space and the intended finish.",
    detail:
      "We bring design support, material selection, custom fabrication and on-site installation together to help deliver glass solutions that fit the project, the space and the intended finish.\n\nWe work with clients, architects and interior designers to understand the application, explore suitable materials and finishes, and coordinate practical details before fabrication begins. Reflexion provides custom decorative glass, LED mirror manufacturing, Saint-Gobain lacquered glass and end-to-end glass project execution in Hyderabad.",
    applications: [
      "Material and finish selection",
      "Design coordination",
      "Measurements and project requirements",
    ],
    image: service,
    alt: "Reflexion glass services including design support, custom fabrication and installation",
    icon: "sparkles",
  },


  {
    slug: "custom-decorative-glass",
    name: "Custom Decorative Glass",
    short:
      "Unique glass designs tailored to client requirements using advanced processing and finishing techniques.",
    detail:
      "From printed and textured effects to distinctive feature applications, we develop decorative glass solutions around the look, function and setting of each project.",
    applications: ["Feature walls", "Partitions", "Shutters and doors", "Retail and hospitality interiors"],
    image: decorative,
    alt: "Custom decorative glass processing by Reflexion glass manufacturing",
    icon: "sparkles",
  },
  {
    slug: "led-mirror-manufacturing",
    name: "In-House LED Mirror Manufacturing",
    short:
      "Premium LED mirrors designed and manufactured in-house with size, lighting and functionality options.",
    detail:
      "Reflexion manufactures LED mirrors with customisation options for size, lighting and functionality. Each mirror is planned around the installation setting and the needs of the space.",
    applications: ["Residential bathrooms", "Hotels", "Corporate washrooms", "Retail"],
    image: ledMirror,
    alt: "In-house LED mirror manufacturing at Reflexion",
    icon: "lightbulb",
  },

  // {
  //   slug: "saint-gobain-lacquered-glass",
  //   name: "Saint-Gobain Lacquered Glass Solutions",
  //   short:
  //     "Authorized dealer for genuine Saint-Gobain lacquered glass, backed by quality assurance and technical expertise.",
  //   detail:
  //     "As an Authorized Saint-Gobain Dealer, we offer genuine Saint-Gobain lacquered glass products backed by quality assurance and technical expertise, from colour selection through to fabrication and fitting.",
  //   applications: ["Wall panelling", "Kitchen shutters", "Wardrobe shutters", "Feature cladding"],
  //   image: backpainted,
  //   alt: "Saint-Gobain lacquered glass solutions supplied by Reflexion",
  //   icon: "layers",
  // },

  {
    slug: "project-execution-installation",
    name: "End-to-End Project Execution & Installation",
    short:
      "Measurement, fabrication, delivery and installation handled by our dedicated service team.",
    detail:
      "We coordinate the practical steps that turn a glass requirement into a finished installation—from site measurement and fabrication planning to delivery, fitting and final checks.",
    applications: ["Corporate fit-outs", "Residential projects", "Institutional buildings", "Retail rollouts"],
    image: partition,
    alt: "Reflexion glass installation and project execution team work",
    icon: "hardhat",
  },
];
