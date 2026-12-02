import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ActionLink } from "@/components/ActionButton";
import { services } from "@/data/services";

const title = "Services | Reflexion Glass Manufacturing Services";
const description =
  "Reflexion glass manufacturing services: custom decorative glass, in-house LED mirror manufacturing, Saint-Gobain lacquered glass solutions and end-to-end installation.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="From Glass to Finished Space."
        description="Architectural Glass Services | Design, Fabrication & Installation"
      />

      <div className="section-y">
        <div className="container-page space-y-14 lg:space-y-20">
          {services.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className="grid items-center gap-8 scroll-mt-28 lg:grid-cols-2 lg:gap-14"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <img
                  src={s.image}
                  alt={s.alt}
                  loading="lazy"
                  width={1000}
                  height={750}
                  className="w-full border border-border object-cover"
                />
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <h2 className="text-2xl font-bold text-secondary sm:text-3xl">{s.name}</h2>
                <span className="rule-accent mt-4" />
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {s.detail.split("\n\n").map((paragraph, index) => (
                    <p key={`${s.slug}-detail-${index}`}>{paragraph}</p>
                  ))}
                </div>
                <h3 className="mt-6 text-sm font-bold tracking-[0.14em] text-secondary uppercase">
                  Applications
                </h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {s.applications.map((a) => (
                    <li key={a} className="flex gap-2.5 text-sm text-foreground">
                      <span className="mt-2 size-1.5 shrink-0 bg-primary" aria-hidden="true" />
                      {a}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <ActionLink to="/contact" className="w-full sm:w-auto">
                    Enquire Now
                  </ActionLink>
                  <WhatsAppButton
                    variant="outline"
                    className="w-full sm:w-auto"
                    message={`Hello Reflexion, I would like to enquire about your ${s.name} service.`}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>


      <section className="w-full bg-primary py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">

          {/* CTA Content */}
          <div className="max-w-3xl text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-5">
              Have a Glass Requirement? Let’s Work It Out.
            </h2>

            <p className="text-lg md:text-xl leading-relaxed text-white/90">
              Share your brief, drawings or approximate dimensions.
              We’ll discuss the application and the next steps with you.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 shrink-0">
            <a
              href="/contact"
              className="bg-[#17191C] text-white px-8 py-4 font-semibold hover:bg-black transition-colors"
            >
              Start a Project
            </a>

            <a
              href="https://wa.me/917330882240"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white text-white px-8 py-4 font-semibold hover:bg-white hover:text-primary transition-colors"
            >
              WhatsApp Us
            </a>
          </div>

        </div>
      </section>

    </>
  );
}
