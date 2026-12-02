import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Phone } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { products } from "@/data/products";
import { site } from "@/config/site";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Product not found | Reflexion" }, { name: "robots", content: "noindex" }],
      };
    }
    const p = loaderData.product;
    const title = `${p.name} | Reflexion Glass Products`;
    return {
      meta: [
        { title },
        { name: "description", content: p.short },
        { property: "og:title", content: title },
        { property: "og:description", content: p.short },
        { property: "og:url", content: `/products/${p.slug}` },
      ],
      links: [{ rel: "canonical", href: `/products/${p.slug}` }],
    };
  },
  notFoundComponent: ProductNotFound,
  component: ProductDetail,
});

function ProductNotFound() {
  return (
    <div className="section-y">
      <div className="container-page text-center">
        <h1 className="text-2xl font-bold text-secondary sm:text-3xl">Product not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The product you are looking for is not available.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-dark"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> Back to Products
        </Link>
      </div>
    </div>
  );
}

function ProductDetail() {
  const { product: p } = Route.useLoaderData();
  const gallery = p.images?.length ? p.images : [p.image];
  const [active, setActive] = useState(0);
  const mainImage = gallery[Math.min(active, gallery.length - 1)];
  const phone = site.phones[0];

  return (
    <>
      <div className="section-y">
        <div className="container-page">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to Products
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <img
                src={mainImage}
                alt={p.alt}
                width={1000}
                height={750}
                className="w-full border border-border object-cover"
              />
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
                {p.category} Glass Solutions
              </p>
              <h1 className="hero-title mt-2 text-2xl font-bold text-secondary sm:text-3xl">{p.name}</h1>
              <span className="rule-accent mt-4" />
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {p.short}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {p.detail}
              </p>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h2 className="text-sm font-bold tracking-[0.14em] text-secondary uppercase">
                    Key features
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
                Specifications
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
                  message={`Hello Reflexion, I would like to know more about ${p.name}.`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <CTASection title="Need a quote for a glass product?" />
    </>
  );
}
