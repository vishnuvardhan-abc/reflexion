/** SERVICES — from the Reflexion company profile. Edit here. */
import decorative from "@/assets/product-decorative.jpg";
import ledMirror from "@/assets/product-led-mirror.jpg";
import backpainted from "@/assets/product-backpainted.jpg";
import partition from "@/assets/product-partition.jpg";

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
    slug: "custom-decorative-glass",
    name: "Custom Decorative Glass",
    short:
      "Unique glass designs tailored to client requirements using advanced processing and finishing techniques.",
    detail:
      "We create unique glass designs tailored to client requirements using advanced processing and finishing techniques — printed, textured and artistic applications developed in-house for residential and commercial interiors.",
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
      "Reflexion designs and manufactures premium LED mirrors with customisation options for size, lighting and functionality — produced in our own facility so quality and lead times stay under our control.",
    applications: ["Residential bathrooms", "Hotels", "Corporate washrooms", "Retail"],
    image: ledMirror,
    alt: "In-house LED mirror manufacturing at Reflexion",
    icon: "lightbulb",
  },
  {
    slug: "saint-gobain-lacquered-glass",
    name: "Saint-Gobain Lacquered Glass Solutions",
    short:
      "Authorized dealer for genuine Saint-Gobain lacquered glass, backed by quality assurance and technical expertise.",
    detail:
      "As an Authorized Saint-Gobain Dealer, we offer genuine Saint-Gobain lacquered glass products backed by quality assurance and technical expertise, from colour selection through to fabrication and fitting.",
    applications: ["Wall panelling", "Kitchen shutters", "Wardrobe shutters", "Feature cladding"],
    image: backpainted,
    alt: "Saint-Gobain lacquered glass solutions supplied by Reflexion",
    icon: "layers",
  },
  {
    slug: "project-execution-installation",
    name: "End-to-End Project Execution & Installation",
    short:
      "Measurement, fabrication, delivery and installation handled by our dedicated service team.",
    detail:
      "Reflexion manages projects end to end — site measurement, fabrication, delivery and installation — supported by a dedicated installation and service team and professional project management for timely execution.",
    applications: ["Corporate fit-outs", "Residential projects", "Institutional buildings", "Retail rollouts"],
    image: partition,
    alt: "Reflexion glass installation and project execution team work",
    icon: "hardhat",
  },
];
