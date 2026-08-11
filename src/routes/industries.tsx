import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { SectionHeading } from "@/components/SectionHeading";
import { IndustryCard } from "@/components/Cards";
import { industries, industryList } from "@/data/industries";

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
    links: [{ rel: "canonical", href: "/industries" }],
  }),
  component: Industries,
});

function Industries() {
  return (
    <>
      <PageHero
        eyebrow="Industries Served"
        title="Reflexion Glass Solutions for Industries"
        description="We deliver architectural and interior glass across the sectors we have worked with since 2007 — from corporate workplaces to healthcare, education, hospitality and homes."
      />

      <section className="section-y">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-2">
            {industries.map((i) => (
              <IndustryCard key={i.name} industry={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-surface">
        <div className="container-page">
          <SectionHeading
            eyebrow="Full List"
            title="Sectors we work with"
            description="As listed in the Reflexion company profile."
          />
          <ul className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {industryList.map((i) => (
              <li key={i} className="bg-background px-5 py-4 text-sm font-medium text-foreground">
                {i}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection title="Working on a project in your sector?" />
    </>
  );
}
