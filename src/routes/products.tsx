import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ActionLink } from "@/components/ActionButton";
import { SectionHeading } from "@/components/SectionHeading";
import { products, otherCommercialSolutions } from "@/data/products";

const title = "Products | Reflexion Glass Products & Glass Solutions";
const description =
  "Explore Reflexion glass products — shower cubicles, LED mirrors, kitchen and wardrobe glass shutters, office glass partitions, back painted wall panelling and decorative glass.";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/products" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Reflexion glass products",
          itemListElement: products.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Product",
              name: p.name,
              description: p.short,
              brand: { "@type": "Brand", name: "Reflexion" },
            },
          })),
        }),
      },
    ],
  }),
  component: Products,
});

function Products() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Reflexion Glass Products"
        description="Residential and commercial glass products designed, fabricated and installed by Reflexion. Every product is made to measure for the space it serves."
      />

      <div className="section-y">
        <div className="container-page space-y-14 lg:space-y-20">
          {products.map((p, i) => (
            <article
              key={p.slug}
              id={p.slug}
              className="grid gap-8 scroll-mt-28 lg:grid-cols-2 lg:gap-14"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <img
                  src={p.image}
                  alt={p.alt}
                  loading="lazy"
                  width={1000}
                  height={750}
                  className="w-full border border-border object-cover"
                />
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                  {p.category} Glass Solutions
                </p>
                <h2 className="mt-2 text-2xl font-bold text-secondary sm:text-3xl">{p.name}</h2>
                <span className="rule-accent mt-4" />
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {p.short}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {p.detail}
                </p>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-bold tracking-[0.14em] text-secondary uppercase">
                      Key features
                    </h3>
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
                    <h3 className="text-sm font-bold tracking-[0.14em] text-secondary uppercase">
                      Applications
                    </h3>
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

                <h3 className="mt-6 text-sm font-bold tracking-[0.14em] text-secondary uppercase">
                  Specifications
                </h3>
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
                  <ActionLink to="/contact" className="w-full sm:w-auto">
                    Enquire Now
                  </ActionLink>
                  <WhatsAppButton
                    variant="outline"
                    className="w-full sm:w-auto"
                    message={`Hello Reflexion, I would like to know more about ${p.name}.`}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <section className="section-y bg-surface">
        <div className="container-page">
          <SectionHeading
            eyebrow="Also Available"
            title="Additional commercial glass solutions"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {otherCommercialSolutions.map((o) => (
              <article key={o.name} className="border border-border bg-background p-6">
                <h3 className="text-base font-bold text-secondary">{o.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {o.description}
                </p>
                <WhatsAppButton
                  size="sm"
                  variant="ghost"
                  label="WhatsApp Enquiry"
                  className="mt-4 px-0"
                  message={`Hello Reflexion, I would like to enquire about ${o.name}.`}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Need a quote for a glass product?" />
    </>
  );
}
