import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard } from "@/components/Cards";
import { products, otherCommercialSolutions } from "@/data/products";

const title = "Products | Reflexion Glass Products & Glass Solutions";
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
        eyebrow="Products"
        title="Reflexion Glass Products"
        description="Residential and commercial glass products designed, fabricated and installed by Reflexion. Every product is made to measure for the space it serves."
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
