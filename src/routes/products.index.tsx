import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard } from "@/components/Cards";
import { products, otherCommercialSolutions } from "@/data/products";

const title = "Our Products | Glass Products, Designed for the Space They Serve.";
const description =
  "Explore Reflexion glass products — shower cubicles, LED mirrors, kitchen and wardrobe glass shutters, office glass partitions, back painted wall panelling and decorative glass.";

export const Route = createFileRoute("/products/")({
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
        eyebrow="Our Products"
        title="Glass Products, Designed for the Space They Serve."
        description="Explore residential and commercial glass products selected, customised or manufactured by Reflexion to suit the requirements of each space."
      />

      <div className="section-y">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </div>

      <section className="section-y bg-surface">
        <div className="container-page">
          <SectionHeading
            eyebrow="Also Available"
            title="Additional commercial glass solutions"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherCommercialSolutions.map((o) => (
              <article
                key={o.name}
                className="group flex h-full flex-col overflow-hidden border border-border bg-background transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface">
                  <img
                    src={o.image}
                    alt={o.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    Commercial
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-secondary">
                    {o.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {o.description}
                  </p>
                  <WhatsAppButton
                    size="sm"
                    variant="ghost"
                    label="WhatsApp Enquiry"
                    className="mt-4 self-start px-0"
                    message={`Hello Reflexion, I would like to enquire about ${o.name}.`}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Need a quote for a glass product?" />
    </>
  );
}
