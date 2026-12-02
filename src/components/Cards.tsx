import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Lightbulb, Layers, HardHat } from "lucide-react";
import type { Product } from "@/data/products";
import type { Service } from "@/data/services";
import type { Industry } from "@/data/industries";
import type { Project } from "@/data/projects";
import { WhatsAppButton } from "./WhatsAppButton";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col border border-border bg-card transition-colors hover:border-primary/60">
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        className="block aspect-4/3 overflow-hidden bg-muted"
      >
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          width={1000}
          height={750}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
          {product.category}
        </p>
        <h3 className="mt-2 text-lg font-bold text-secondary">
          <Link
            to="/products/$slug"
            params={{ slug: product.slug }}
            className="transition-colors hover:text-primary"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {product.short}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            to="/products/$slug"
            params={{ slug: product.slug }}
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-brand-dark"
          >
            View Product <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>

          <WhatsAppButton
            size="sm"
            variant="outline"
            label="WhatsApp Enquiry"
            message={`Hello Reflexion, I would like an enquiry about ${product.name}.`}
          />
        </div>
      </div>
    </article>
  );
}

const icons = { sparkles: Sparkles, lightbulb: Lightbulb, layers: Layers, hardhat: HardHat };

export function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.icon];
  return (
    <article className="flex h-full flex-col border border-border bg-card p-6 transition-colors hover:border-primary/60">
      <span className="inline-flex size-11 items-center justify-center rounded-sm bg-primary/10 text-primary">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-base font-bold text-secondary">{service.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.short}</p>
    </article>
  );
}

export function IndustryCard({ industry }: { industry: Industry }) {
  return (
    <article className="group flex h-full flex-col border border-border bg-card">
      <div className="aspect-16/10 overflow-hidden bg-muted">
        <img
          src={industry.image}
          alt={industry.alt}
          loading="lazy"
          width={1000}
          height={700}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-base font-bold text-secondary">{industry.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {industry.description}
        </p>
        <p className="mt-4 border-t border-border pt-4 text-sm text-foreground">
          <span className="font-semibold text-secondary">Glass applications: </span>
          {industry.application}
        </p>
      </div>
    </article>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className="group flex h-full flex-col border border-border bg-card transition-colors hover:border-primary/60"
    >
      <div className="aspect-16/10 overflow-hidden bg-muted">
        <img
          src={project.image}
          alt={project.alt}
          loading="lazy"
          width={1000}
          height={700}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
          {project.sector}
        </p>
        <h3 className="mt-2 text-base font-bold text-secondary">{project.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
      </div>
    </Link>
  );
}
