import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ArrowRight, ChevronLeft,ChevronRight } from "lucide-react";
import heroImg from "@/assets/hero-glass.jpg";
import facilityImg from "@/assets/facility.png";
import { ActionLink } from "@/components/ActionButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard, ServiceCard, IndustryCard, ProjectCard } from "@/components/Cards";
import { CTASection } from "@/components/CTASection";
// import { TrustedClients } from "@/components/TrustedClients";
import TrustedClients from "@/components/TrustedClients";
import StatsSection from "@/components/StatsSection";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { projects } from "@/data/projects";
import { site } from "@/config/site";
import { useRef } from "react";



import {
  Users,
  Palette,
  Award,
  Settings,
  Building2,
} from "lucide-react";



 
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
  { title: "20+ Years of Industry Experience", body: "Delivering glass solutions in Hyderabad since 2007." },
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
            <p className="hero-eyebrow text-xs font-semibold tracking-[0.22em] text-primary uppercase">
              Reflexion · Since {site.since}
            </p>
            <h1 className="hero-title mt-4 text-3xl leading-tight font-bold text-background sm:text-4xl lg:text-5xl">
              Architectural Glass Crafted for Exceptional Spaces.
            </h1>
            <p className="hero-text mt-5 max-w-xl text-base leading-relaxed text-background/80">
              Reflexion is a Hyderabad-based architectural and interior glass solutions specialist established in 2007. We work with architects, interior designers, businesses, builders and homeowners to bring considered glass applications to life—from material selection and custom fabrication to delivery and installation.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ActionLink to="/products" size="lg" withArrow className="w-full sm:w-auto">
                Explore Our Glass Solutions
              </ActionLink>
              <ActionLink to="/contact" variant="outlineLight" size="lg" className="w-full sm:w-auto">
                Start a Project
              </ActionLink>
              <WhatsAppButton
                variant="outline"
                className="w-full border-background/40 text-background hover:border-primary hover:text-primary sm:w-auto"
              />
            </div>
          </div>
        </div>

        {/* <div className="relative border-t border-background/10">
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
        </div> */}

      </section>



      {/* ABOUT PREVIEW */}

      <section className="section-y overflow-hidden">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* CONTENT */}
          <div
            className="order-2 lg:order-1"
            style={{
              opacity: 0,
              transform: "translateY(30px)",
              animation:
                "aboutContentReveal 1.6s cubic-bezier(0.22, 1, 0.36, 1) 0.7s forwards",
            }}
          >
            <SectionHeading
              eyebrow="About Reflexion"
              title="Built on Glass. Driven by Precision."
              description="Since 2007, Reflexion has helped shape residential, commercial and institutional spaces with architectural and interior glass solutions. We combine an understanding of materials and finishes with custom design, in-house capabilities and coordinated installation—so every element is considered from the first discussion to the final fit. "
            />

            <ul className="mt-6 space-y-3">
              {[
                "In-house processing capabilities and custom glass design expertise",
                "Authorized Saint-Gobain Dealer for Lacquered Glass",
                "Dedicated installation and service team",
                "Strong focus on quality, precision and customer satisfaction",
              ].map((item, index) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm text-foreground"
                  style={{
                    opacity: 0,
                    transform: "translateY(15px)",
                    animation:
                      `aboutPointReveal 1s cubic-bezier(0.22, 1, 0.36, 1) ${1.5 + index * 0.2
                      }s forwards`,
                  }}
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />

                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* LEARN MORE */}
            <Link
              to="/about"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all duration-300 hover:gap-3 hover:text-brand-dark"
              style={{
                opacity: 0,
                transform: "translateY(15px)",
                animation:
                  "aboutLinkReveal 1s cubic-bezier(0.22, 1, 0.36, 1) 2.4s forwards",
              }}
            >
              Get to Know Reflexion
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          {/* IMAGE */}
          <div className="order-1 lg:order-2 overflow-hidden">
            <div
              className="about-image"
              style={{
                opacity: 0,
                transform: "scale(1.08)",
                animation:
                  "aboutImageReveal 5.5s cubic-bezier(0.22, 1, 0.36, 1) 0.15s forwards",
              }}
            >
              <img
                src={facilityImg}
                alt="Reflexion glass manufacturing and processing facility"
                loading="lazy"
                width={1200}
                height={800}
                className="h-[520px] w-full border border-border object-cover"
              />
            </div>
          </div>

        </div>

        {/* PREMIUM SLOW ANIMATION */}
        <style>{`
    /* IMAGE */
    @keyframes aboutImageReveal {
      0% {
        opacity: 0;
        transform: scale(1.08);
      }

      100% {
        opacity: 1;
        transform: scale(1);
      }
    }

    /* CONTENT */
    @keyframes aboutContentReveal {
      0% {
        opacity: 0;
        transform: translateY(30px);
      }

      100% {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* POINTS */
    @keyframes aboutPointReveal {
      0% {
        opacity: 0;
        transform: translateY(15px);
      }

      100% {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* LINK */
    @keyframes aboutLinkReveal {
      0% {
        opacity: 0;
        transform: translateY(15px);
      }

      100% {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .about-image,
      [style*="aboutContentReveal"],
      [style*="aboutPointReveal"],
      [style*="aboutLinkReveal"] {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
      }
    }
  `}</style>
      </section>
       


      

     {/* trusted client logo */}

      <TrustedClients />


      {/* COMPANY STATS */}
      <StatsSection />
      

      {/*  OLD PRODUCTS PREVIEW */}


      {/* <section className="section-y bg-surface">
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
      </section> */}



      {/* NEW PRODUCT */}


      {/* PRODUCTS PREVIEW */}
      <section className="section-y bg-surface overflow-hidden">
        <div className="container-page">

          <SectionHeading
            eyebrow="Our Products"
            title="Explore Our Glass Solutions"
            description="Find the right glass application for your space, from practical everyday requirements to distinctive design features."
          />

          {/* PRODUCT CAROUSEL */}
          <ProductCarousel />

          <ActionLink
            to="/products"
            variant="outline"
            className="mt-8"
            withArrow
          >
            View all products
          </ActionLink>

        </div>
      </section>


      {/* SERVICES PREVIEW */}
      {/* <section className="section-y">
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
      </section> */}


      {/* new service section */}

      {/* <section className="section-y">
        <div className="container-page">
          <div className="services-heading-reveal">
            <SectionHeading
              eyebrow="Specialized Services"
              title="Glass manufacturing services built around your project"
            />
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, index) => (
              <div
                key={s.slug}
                className="service-card-reveal"
                style={{
                  animationDelay: `${0.2 + index * 0.15}s`,
                }}
              >
                <ServiceCard service={s} />
              </div>
            ))}
          </div>
        </div>

        <style>{`
    .services-heading-reveal {
      opacity: 0;
      transform: translateY(30px);
      animation: servicesHeadingReveal 0.9s
        cubic-bezier(0.22, 1, 0.36, 1) 0.1s forwards;
    }

    .service-card-reveal {
      opacity: 0;
      transform: translateY(45px);
      animation: serviceCardReveal 0.8s
        cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .service-card-reveal > * {
      transition:
        transform 0.4s ease,
        box-shadow 0.4s ease;
    }

    .service-card-reveal:hover > * {
      transform: translateY(-6px);
    }

    @keyframes servicesHeadingReveal {
      from {
        opacity: 0;
        transform: translateY(30px);
      }

      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes serviceCardReveal {
      from {
        opacity: 0;
        transform: translateY(45px);
      }

      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .services-heading-reveal,
      .service-card-reveal {
        animation: none;
        opacity: 1;
        transform: none;
      }

      .service-card-reveal:hover > * {
        transform: none;
      }
    }
  `}</style>
      </section> */}

      {/* sidharth has given a documentation based on that new service */}


      <section className="section-y">
        <div className="container-page">
          <div className="services-heading-reveal">
            <SectionHeading
              eyebrow="Our Services"
              title="From Material to Installation, We Manage the Details"
              description="A successful glass installation depends on more than the material. Our team coordinates requirements, measurements, design details, fabrication, delivery and fitting to help keep each project moving with clarity and care."
            />
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, index) => (
              <div
                key={s.slug}
                className="service-card-reveal"
                style={{
                  animationDelay: `${0.2 + index * 0.15}s`,
                }}
              >
                <ServiceCard service={s} />
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-dark"
            >
              Explore Our Services
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        <style>{`
    .services-heading-reveal {
      opacity: 0;
      transform: translateY(30px);
      animation: servicesHeadingReveal 0.9s
        cubic-bezier(0.22, 1, 0.36, 1) 0.1s forwards;
    }

    .service-card-reveal {
      opacity: 0;
      transform: translateY(45px);
      animation: serviceCardReveal 0.8s
        cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .service-card-reveal > * {
      transition: transform 0.4s ease, box-shadow 0.4s ease;
    }

    .service-card-reveal:hover > * {
      transform: translateY(-6px);
    }

    @keyframes servicesHeadingReveal {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes serviceCardReveal {
      from { opacity: 0; transform: translateY(45px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @media (prefers-reduced-motion: reduce) {
      .services-heading-reveal,
      .service-card-reveal {
        animation: none;
        opacity: 1;
        transform: none;
      }

      .service-card-reveal:hover > * {
        transform: none;
      }
    }
  `}</style>
      </section>

      

      {/* INDUSTRIES PREVIEW */}

      <section className="section-y bg-surface">
        <div className="container-page">
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Glass Solutions Across Industries"
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((i) => (
              <IndustryCard key={i.name} industry={i} />
            ))}
          </div>

          <div className="mt-10">
            <Link
              to="/industries"
              className="inline-flex items-center gap-2 border border-border bg-background px-5 py-3 text-sm font-semibold text-secondary transition-colors hover:border-primary hover:text-primary"
            >
              Explore Industries Served
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>


      {/* PROJECTS PREVIEW */}

      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our Projects"
            title="Recent Glass Projects"
            description="See how Reflexion glass products and solutions have been applied across real spaces, from offices and hotels to homes and retail interiors."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {projects.slice(0, 4).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          <div className="mt-10">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 border border-border bg-background px-5 py-3 text-sm font-semibold text-secondary transition-colors hover:border-primary hover:text-primary"
            >
              Explore Our Projects
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>


      {/* WHY CHOOSE */}
      {/* <section className="section-y">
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
      </section> */}

      {/* above one is the old one */}

      {/* why reflexion new oneacoording to documentation */}



      <section className="section-y overflow-hidden bg-[#F5F6F8]">
        <div className="container-page">

          {/* Heading */}
          <div className="why-heading">
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Why Choose Reflexion
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight text-secondary sm:text-4xl lg:text-5xl">
              Why Designers Choose Reflexion
            </h2>
          </div>

          {/* Cards */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Users,
                title: "Material Expertise",
                body: "Support in selecting glass, finishes and applications for the space.",
              },
              {
                icon: Palette,
                title: "Custom Design Capability",
                body: "Decorative glass and LED mirror options tailored to project requirements.",
              },
              {
                icon: Award,
                title: "Trusted Lacquered Glass",
                body: "Saint-Gobain lacquered glass supplied in line with current authorisation.",
              },
              {
                icon: Settings,
                title: "Coordinated Execution",
                body: "Measurement, fabrication, delivery and installation managed as a connected process.",
              },
              {
                icon: Building2,
                title: "Residential & Commercial Experience",
                body: "Solutions for homes, offices and professional environments.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="why-card group"
                  style={{
                    animationDelay: `${index * 150}ms`,
                  }}
                >
                  <div className="flex size-14 items-center justify-center rounded-xl bg-red-100 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon className="size-7" strokeWidth={2} />
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-secondary">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {item.body}
                  </p>
                </article>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-12">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-base font-semibold text-primary transition-colors hover:text-brand-dark"
            >
              Why Reflexion
              <span aria-hidden="true">→</span>
            </Link>
          </div>

        </div>

        <style>{`
    .why-heading {
      opacity: 0;
      transform: translateY(25px);
      animation: whyHeadingReveal 0.8s ease-out forwards;
    }

    .why-card {
      min-height: 225px;
      padding: 32px;
      border: 1px solid #D9DDE2;
      border-radius: 14px;
      background: #FFFFFF;
      box-shadow: 0 2px 4px rgba(0,0,0,0.06);

      opacity: 0;
      transform: translateY(45px);

      animation: whyCardReveal 0.8s
        cubic-bezier(0.22, 1, 0.36, 1) forwards;

      transition:
        transform 0.35s ease,
        box-shadow 0.35s ease,
        border-color 0.35s ease;
    }

    .why-card:hover {
      transform: translateY(-7px);
      border-color: hsl(var(--primary) / 0.4);
      box-shadow: 0 16px 35px rgba(0,0,0,0.10);
    }

    @keyframes whyHeadingReveal {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes whyCardReveal {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (max-width: 640px) {
      .why-card {
        min-height: 190px;
        padding: 25px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .why-heading,
      .why-card {
        animation: none;
        opacity: 1;
        transform: none;
      }

      .why-card:hover {
        transform: none;
      }
    }
  `}</style>
      </section>


      
      


      <CTASection />
    </>
  );
}





/* PRODUCT CAROUSEL */
function ProductCarousel() {
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const scroll = (direction: "left" | "right") => {
    if (!carouselRef.current) return;

    const amount = carouselRef.current.clientWidth * 0.85;

    carouselRef.current.scrollBy({
      left: direction === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative mt-10">

      {/* LEFT ARROW */}
      <button
        type="button"
        onClick={() => scroll("left")}
        aria-label="Previous products"
        className="absolute left-0 top-1/2 z-20 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-secondary shadow-sm transition-all duration-300 hover:scale-105 hover:border-primary hover:bg-primary hover:text-primary-foreground"
      >
        <ChevronLeft className="size-5" aria-hidden="true" />
      </button>

      {/* PRODUCTS */}
      <div
        ref={carouselRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-1 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product) => (
          <div
            key={product.slug}
            className="w-[85%] shrink-0 snap-start sm:w-[48%] lg:w-[calc((100%-72px)/4)]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* RIGHT ARROW */}
      <button
        type="button"
        onClick={() => scroll("right")}
        aria-label="Next products"
        className="absolute right-0 top-1/2 z-20 flex size-11 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-secondary shadow-sm transition-all duration-300 hover:scale-105 hover:border-primary hover:bg-primary hover:text-primary-foreground"
      >
        <ChevronRight className="size-5" aria-hidden="true" />
      </button>

    </div>
  );
}
