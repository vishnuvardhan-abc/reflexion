import { createFileRoute, Link } from "@tanstack/react-router";

import { CTASection } from "@/components/CTASection";
import { projects, projectTypes } from "@/data/projects";

import heroImage from "@/assets/hero-glass.jpg";

const title = "Our Projects | Completed Glass Projects by Reflexion";

const description =
  "Explore completed Reflexion glass projects across corporate offices, commercial buildings, hotels, residential interiors and retail spaces.";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/projects" },
    ],

    links: [
      {
        rel: "canonical",
        href: "/projects",
      },
    ],
  }),

  component: Projects,
});

function Projects() {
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
                Projects
              </span>
            </div>

            <p className="hero-eyebrow text-xs font-semibold tracking-[0.22em] text-primary uppercase">
              Our Projects
            </p>

            <h1 className="hero-title mt-3 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Glass Projects, Delivered.
            </h1>

            <p className="hero-text mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
              A selection of recent Reflexion projects across workspaces,
              hospitality, retail and residential interiors — each delivered
              around the needs of the space.
            </p>

          </div>
        </div>
      </section>

      {/* PROJECT CARDS */}
      <section className="section-y">
        <div className="container-page">

          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
              Selected Work
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-secondary sm:text-4xl">
              Projects across industries
            </h2>

            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Every project starts with the space. Explore how Reflexion glass
              products have been applied across different environments.
            </p>
          </div>

          {/* CARDS */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {projects.map((project, index) => (
              <Link
                key={project.slug}
                to="/projects/$slug"
                params={{ slug: project.slug }}
                className="project-card group block"
                style={{
                  animationDelay: `${index * 120}ms`,
                }}
              >

                {/* IMAGE */}
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    src={project.image}
                    alt={project.alt}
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
                      {project.name}
                    </h3>

                  </div>

                  <p className="mt-4 text-sm leading-6 text-muted-foreground">
                    {project.summary}
                  </p>

                  <div className="mt-auto border-t border-border pt-4">
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-primary uppercase">
                      Relevant applications
                    </p>

                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                      {project.applications.join(" • ")}
                    </p>
                  </div>

                </div>
              </Link>
            ))}

          </div>
        </div>
      </section>

      {/* FULL PROJECT TYPES LIST */}
      <section className="section-y bg-surface">
        <div className="container-page">

          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
              Project Types
            </p>

            <h2 className="mt-3 text-2xl font-bold text-secondary sm:text-3xl">
              Work we take on
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              From single-room fit-outs to coordinated multi-floor installations.
            </p>
          </div>

          <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">

            {projectTypes.map((type, index) => (
              <div
                key={type}
                className="flex items-center gap-4 bg-background px-5 py-5 transition-colors duration-300 hover:bg-primary/[0.03]"
              >
                <span className="text-xs font-bold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="text-sm font-medium text-secondary">
                  {type}
                </span>
              </div>
            ))}

          </div>

        </div>
      </section>

      <CTASection title="Have a similar project in mind?" />

      {/* ANIMATIONS */}
      <style>{`
        .project-card {
          overflow: hidden;
          border-radius: 14px;
          background: hsl(var(--background));

          opacity: 0;
          transform: translateY(25px);

          animation: projectCardReveal 0.9s
            cubic-bezier(0.22, 1, 0.36, 1) forwards;

          transition:
            transform 0.4s ease,
            box-shadow 0.4s ease;
        }

        .project-card:hover {
          transform: translateY(-5px);
          box-shadow:
            0 18px 40px rgba(0, 0, 0, 0.08);
        }

        @keyframes projectCardReveal {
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
          .project-card {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
