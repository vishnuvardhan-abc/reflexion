import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { CTASection } from "@/components/CTASection";
import { industries, industryList } from "@/data/industries";

import heroImage from "@/assets/industries-hero.png";

const title = "Industries Served | Reflexion Glass Solutions for Industries";

const description =
  "Reflexion glass solutions for corporate offices, IT parks, commercial buildings, educational institutions, hospitality, healthcare, retail and residential projects.";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/industries" },
    ],

    links: [
      {
        rel: "canonical",
        href: "/industries",
      },
    ],
  }),

  component: Industries,
});

function Industries() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[330px] overflow-hidden">
        <img
          src={heroImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/55" />

        <div className="relative mx-auto flex min-h-[330px] max-w-7xl items-center px-6 py-16 lg:px-8">
          <div className="max-w-3xl text-white">

            {/* BREADCRUMB */}
            <div className="mb-6 flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase">
              <span className="text-white/70">
                Home
              </span>

              <span className="text-white/40">
                /
              </span>

              <span className="text-white">
                Industries
              </span>
            </div>

            <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
              Industries Served
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Industries We Serve
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
              Trusted by businesses, architects, builders and institutions
              for precision glass solutions across diverse environments.
            </p>

          </div>
        </div>
      </section>

      {/* INDUSTRY CARDS */}
      <section className="section-y">
        <div className="container-page">

          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
              Our Expertise
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-secondary sm:text-4xl">
              Glass solutions across industries
            </h2>

            <p className="mt-4 text-base leading-7 text-muted-foreground">
              From corporate workplaces to residential interiors, Reflexion
              delivers architectural and interior glass solutions designed
              around the needs of every project.
            </p>
          </div>

          {/* CARDS */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {industries.map((industry, index) => (
              <article
                key={industry.name}
                className="industry-card group"
                style={{
                  animationDelay: `${index * 120}ms`,
                }}
              >

                {/* IMAGE */}
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    src={industry.image}
                    alt={industry.alt}
                    loading="lazy"
                    width={1200}
                    height={750}
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />

                  {/* NUMBER */}
                  <span className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-full bg-white text-xs font-bold text-secondary shadow-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* CONTENT */}
                <div className="flex min-h-[245px] flex-col border border-t-0 border-border bg-background p-6">

                  <div className="flex items-start justify-between gap-4">

                    <h3 className="text-lg font-bold leading-snug text-secondary transition-colors duration-300 group-hover:text-primary">
                      {industry.name}
                    </h3>

                    {/* ARROW */}
                    <span className="industry-card-arrow">
                      <ArrowUpRight
                        className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>

                  </div>

                  <p className="mt-4 text-sm leading-6 text-muted-foreground">
                    {industry.description}
                  </p>

                  <div className="mt-auto border-t border-border pt-4">
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-primary uppercase">
                      Glass Applications
                    </p>

                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                      {industry.application}
                    </p>
                  </div>

                </div>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* FULL SECTOR LIST */}
      <section className="section-y bg-surface">
        <div className="container-page">

          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
              Full List
            </p>

            <h2 className="mt-3 text-2xl font-bold text-secondary sm:text-3xl">
              Sectors we work with
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Our experience extends across commercial, institutional,
              residential and professional environments.
            </p>
          </div>

          <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">

            {industryList.map((industry, index) => (
              <div
                key={industry}
                className="flex items-center gap-4 bg-background px-5 py-5 transition-colors duration-300 hover:bg-primary/[0.03]"
              >
                <span className="text-xs font-bold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="text-sm font-medium text-secondary">
                  {industry}
                </span>
              </div>
            ))}

          </div>

        </div>
      </section>

      <CTASection title="Working on a project in your sector?" />

      {/* ANIMATIONS */}
      <style>{`
        .industry-card {
          overflow: hidden;
          border-radius: 14px;
          background: hsl(var(--background));

          opacity: 0;
          transform: translateY(25px);

          animation: industryCardReveal 0.9s
            cubic-bezier(0.22, 1, 0.36, 1) forwards;

          transition:
            transform 0.4s ease,
            box-shadow 0.4s ease;
        }

        .industry-card:hover {
          transform: translateY(-5px);
          box-shadow:
            0 18px 40px rgba(0, 0, 0, 0.08);
        }

        .industry-card-arrow {
          display: flex;
          width: 38px;
          height: 38px;

          flex-shrink: 0;

          align-items: center;
          justify-content: center;

          border: 1px solid hsl(var(--border));
          border-radius: 9999px;

          color: hsl(var(--secondary));

          transition:
            background-color 0.3s ease,
            border-color 0.3s ease,
            color 0.3s ease,
            transform 0.3s ease;
        }

        .industry-card:hover .industry-card-arrow {
          border-color: hsl(var(--primary));
          background: hsl(var(--primary));
          color: hsl(var(--primary-foreground));
          transform: scale(1.05);
        }

        @keyframes industryCardReveal {
          from {
            opacity: 0;
            transform: translateY(25px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .industry-card {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}