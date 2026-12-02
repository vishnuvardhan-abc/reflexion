import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2, Phone, X } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { projects, type Project } from "@/data/projects";
import { site } from "@/config/site";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Project not found | Reflexion" }, { name: "robots", content: "noindex" }],
      };
    }
    const p = loaderData.project;
    const title = `${p.name} | Reflexion Projects`;
    return {
      meta: [
        { title },
        { name: "description", content: p.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: p.summary },
        { property: "og:url", content: `/projects/${p.slug}` },
      ],
      links: [{ rel: "canonical", href: `/projects/${p.slug}` }],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: ProjectDetail,
});

function ProjectNotFound() {
  return (
    <div className="section-y">
      <div className="container-page text-center">
        <h1 className="text-2xl font-bold text-secondary sm:text-3xl">Project not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The project you are looking for is not available.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-dark"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> Back to Projects
        </Link>
      </div>
    </div>
  );
}

function ProjectDetail() {
  const { project: p } = Route.useLoaderData() as { project: Project };
  const gallery = [p.image, ...(p.images ?? [])];
  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const mainImage = gallery[Math.min(active, gallery.length - 1)];
  const phone = site.phones[0];

  useEffect(() => {
    if (!lightboxOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowRight") {
        setActive((i) => (i + 1) % gallery.length);
      }
      if (event.key === "ArrowLeft") {
        setActive((i) => (i - 1 + gallery.length) % gallery.length);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightboxOpen, gallery.length]);

  return (
    <>
      <div className="section-y">
        <div className="container-page">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to Projects
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Expand image of ${p.name}`}
                className="group/image relative block w-full cursor-zoom-in overflow-hidden border border-border"
              >
                <img
                  src={mainImage}
                  alt={p.alt}
                  width={1000}
                  height={750}
                  className="w-full object-cover"
                />
                <span className="pointer-events-none absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-black/55 text-white opacity-0 transition-opacity duration-200 group-hover/image:opacity-100">
                  <Maximize2 className="size-4" aria-hidden="true" />
                </span>
              </button>
              {gallery.length > 1 && (
                <div className="mt-4 grid grid-cols-4 gap-3">
                  {gallery.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={`Show image ${i + 1} of ${p.name}`}
                      className={`overflow-hidden border transition-colors ${
                        i === active ? "border-primary" : "border-border hover:border-primary/60"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${p.name} view ${i + 1}`}
                        loading="lazy"
                        className="aspect-4/3 w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                {p.sector}
              </p>
              <h1 className="hero-title mt-2 text-2xl font-bold text-secondary sm:text-3xl">{p.name}</h1>
              <span className="rule-accent mt-4" />
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {p.summary}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {p.detail}
              </p>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h2 className="text-sm font-bold tracking-[0.14em] text-secondary uppercase">
                    Project scope
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2.5 text-sm text-foreground">
                        <span className="mt-2 size-1.5 shrink-0 bg-primary" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="text-sm font-bold tracking-[0.14em] text-secondary uppercase">
                    Applications
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {p.applications.map((a) => (
                      <li key={a} className="flex gap-2.5 text-sm text-foreground">
                        <span className="mt-2 size-1.5 shrink-0 bg-primary" aria-hidden="true" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <h2 className="mt-6 text-sm font-bold tracking-[0.14em] text-secondary uppercase">
                Project details
              </h2>
              <dl className="mt-3 divide-y divide-border border border-border">
                {p.specs.map((s) => (
                  <div
                    key={s.label}
                    className="grid grid-cols-1 gap-1 px-4 py-3 text-sm sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4"
                  >
                    <dt className="font-semibold text-secondary">{s.label}</dt>
                    <dd className="min-w-0 text-muted-foreground">{s.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`tel:${phone}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-dark sm:w-auto"
                >
                  <Phone className="size-4" aria-hidden="true" /> Call Us
                </a>
                <WhatsAppButton
                  variant="outline"
                  className="w-full sm:w-auto"
                  message={`Hello Reflexion, I would like to know more about the ${p.name} project.`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <CTASection title="Have a similar project in mind?" />

      {/* IMAGE LIGHTBOX */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${p.name} images`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-10"
        >
          <button
            type="button"
            aria-label="Close image"
            onClick={() => setLightboxOpen(false)}
            className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="size-5" aria-hidden="true" />
          </button>

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(event) => {
                  event.stopPropagation();
                  setActive((i) => (i - 1 + gallery.length) % gallery.length);
                }}
                className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
              >
                <ChevronLeft className="size-6" aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-label="Next image"
                onClick={(event) => {
                  event.stopPropagation();
                  setActive((i) => (i + 1) % gallery.length);
                }}
                className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
              >
                <ChevronRight className="size-6" aria-hidden="true" />
              </button>
            </>
          )}

          <img
            src={mainImage}
            alt={`${p.name} view ${active + 1}`}
            onClick={(event) => event.stopPropagation()}
            className="max-h-full max-w-full object-contain"
          />

          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs font-medium tracking-[0.16em] text-white/70">
            {String(active + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
          </p>
        </div>
      )}
    </>
  );
}
