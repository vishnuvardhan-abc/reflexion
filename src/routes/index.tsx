import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-glass.jpg";
import facilityImg from "@/assets/facility.jpg";
import { ActionLink } from "@/components/ActionButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard, ServiceCard, IndustryCard } from "@/components/Cards";
import { CTASection } from "@/components/CTASection";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { site } from "@/config/site";

const title = "Reflexion | Glass Manufacturer & Glass Solutions, Hyderabad";
const description =
  "Reflexion delivers architectural and interior glass solutions in Hyderabad — shower cubicles, LED mirrors, glass partitions, lacquered glass panelling and custom decorative glass since 2007.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const strengths = [
  { title: "19+ Years of Industry Experience", body: "Delivering glass solutions in Hyderabad since 2007." },
  { title: "1700+ Completed Projects", body: "700+ residential and 1000+ commercial office projects." },
  { title: "Authorized Saint-Gobain Dealer", body: "Genuine Saint-Gobain lacquered glass, backed by technical expertise." },
  { title: "In-House Manufacturing", body: "Premium LED mirrors and decorative glass produced in our own facility." },
  { title: "Custom Glass Design Expertise", body: "Designs developed around each client's requirement." },
  { title: "End-to-End Project Execution", body: "Measurement, fabrication, delivery and installation by our own team." },
];

function Home() {
  return (
    <>
      <section className="relative bg-secondary">
        <img
          src={heroImg}
          alt="Architectural glass facade representing Reflexion glass solutions"
          width={1600}
          height={1000}
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover opacity-30"
        />
        <div className="relative container-page py-16 md:py-28 lg:py-32">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
              Reflexion · Since {site.since}
            </p>
            <h1 className="mt-4 text-3xl leading-tight font-bold text-background sm:text-4xl lg:text-5xl">
              Advanced Glass Solutions for Modern Spaces
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-background/80">
              Reflexion is one of Hyderabad's leading specialists in architectural and
              interior glass solutions for residential, commercial and institutional
              spaces — combining globally trusted materials with in-house manufacturing
              and expert craftsmanship.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ActionLink to="/products" size="lg" withArrow className="w-full sm:w-auto">
                View Products
              </ActionLink>
              <ActionLink to="/contact" variant="outlineLight" size="lg" className="w-full sm:w-auto">
                Contact Us
              </ActionLink>
              <WhatsAppButton
                variant="outline"
                className="w-full border-background/40 text-background hover:border-primary hover:text-primary sm:w-auto"
              />
            </div>
          </div>
        </div>
        <div className="relative border-t border-background/10">
          <dl className="container-page grid grid-cols-2 gap-y-6 py-8 lg:grid-cols-4">
            {[
              ["19+", "Years of experience"],
              ["700+", "Residential projects"],
              ["1000+", "Commercial projects"],
              ["Saint-Gobain", "Authorized dealer"],
            ].map(([value, label]) => (
              <div key={label} className="min-w-0">
                <dt className="truncate font-display text-xl font-bold text-primary sm:text-2xl">
                  {value}
                </dt>
                <dd className="mt-1 text-xs text-background/70 sm:text-sm">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="section-y">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <SectionHeading
              eyebrow="About Reflexion"
              title="A trusted glass manufacturing and solutions partner"
              description="Established in 2007, Reflexion has partnered with architects, interior designers, builders, contractors and corporate clients for nearly two decades to create functional, elegant and innovative glass installations."
            />
            <ul className="mt-6 space-y-3">
              {[
                "In-house manufacturing capabilities and custom glass design expertise",
                "Authorized Saint-Gobain Dealer for Lacquered Glass",
                "Dedicated installation and service team",
                "Strong focus on quality, precision and customer satisfaction",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm text-foreground">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 hover:text-brand-dark"
            >
              Learn More <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="order-1 lg:order-2">
            <img
              src={facilityImg}
              alt="Reflexion glass manufacturing and processing facility"
              loading="lazy"
              width={1200}
              height={800}
              className="w-full border border-border object-cover"
            />
          </div>
        </div>
      </section>

      {/* PRODUCTS PREVIEW */}
      <section className="section-y bg-surface">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our Products"
            title="Featured Reflexion glass products"
            description="A selection of the residential and commercial glass products we design, fabricate and install."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 4).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
          <ActionLink to="/products" variant="outline" className="mt-8" withArrow>
            View all products
          </ActionLink>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Specialized Services"
            title="Glass manufacturing services built around your project"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES PREVIEW */}
      <section className="section-y bg-surface">
        <div className="container-page">
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Glass solutions across residential, commercial and institutional spaces"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((i) => (
              <IndustryCard key={i.name} industry={i} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section-y">
        <div className="container-page">
          <SectionHeading eyebrow="Why Reflexion" title="Why clients choose Reflexion" />
          <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map((s) => (
              <div key={s.title} className="bg-background p-6">
                <h3 className="text-base font-bold text-secondary">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
