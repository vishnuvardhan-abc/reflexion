import { createFileRoute } from "@tanstack/react-router";
import facilityImg from "@/assets/facility.jpg";
import corporateImg from "@/assets/industry-corporate.jpg";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { industryList } from "@/data/industries";

const title = "About Reflexion | Glass Manufacturer in Hyderabad";
const description =
  "Learn about Reflexion, a Hyderabad glass manufacturer and architectural glass specialist since 2007 — our vision, mission, manufacturing capabilities and quality commitment.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const mission = [
  "Deliver world-class glass solutions with uncompromising quality.",
  "Create aesthetically superior and functional spaces.",
  "Build long-term relationships with architects, designers, builders and clients.",
  "Continuously innovate through new materials, designs and manufacturing processes.",
  "Ensure timely execution and professional project management.",
];

const personnel = [
  {
    name: "Mr. V. Rajan Kumar",
    role: "Managing Partner",
    bio: "With extensive experience in architectural glass applications and project execution, Mr. Rajan Kumar has been instrumental in establishing Reflexion as a trusted partner for leading architects, builders and corporate clients.",
  },
  {
    name: "Mr. Siddharth Gangal",
    role: "Partner",
    bio: "Mr. Siddharth Gangal leads business development, customer relationships and strategic growth initiatives, helping expand Reflexion's presence across residential and commercial markets.",
  },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About Reflexion"
        description="Premium architectural glass and interior glass solutions — transforming spaces through glass since 2007."
      />

      <section className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Company Overview" title="Nearly two decades of glass expertise" />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                Established in 2007, Reflexion is one of Hyderabad's leading specialists in
                architectural and interior glass solutions for residential, commercial and
                institutional spaces.
              </p>
              <p>
                For nearly two decades, we have partnered with architects, interior designers,
                builders, contractors and corporate clients to create functional, elegant and
                innovative glass installations that enhance modern living and workspaces.
              </p>
              <p>
                With a strong focus on quality, precision and customer satisfaction, Reflexion has
                successfully completed over 700+ residential projects and 1000+ commercial office
                projects, making us a trusted name in the industry.
              </p>
              <p>
                As an Authorized Saint-Gobain Dealer for Lacquered Glass, we combine globally
                trusted materials with expert craftsmanship and in-house manufacturing capabilities
                to deliver exceptional results. In addition to standard glass solutions, we
                specialize in custom-designed decorative glass applications and premium LED mirrors
                manufactured in-house.
              </p>
            </div>
          </div>
          <div className="grid gap-6">
            <img
              src={facilityImg}
              alt="Reflexion glass manufacturing facility in Hyderabad"
              loading="lazy"
              width={1200}
              height={800}
              className="w-full border border-border object-cover"
            />
            <img
              src={corporateImg}
              alt="Architectural glass solutions installed in a corporate office"
              loading="lazy"
              width={1000}
              height={700}
              className="w-full border border-border object-cover"
            />
          </div>
        </div>
      </section>

      <section className="section-y bg-surface">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div className="border border-border bg-background p-7">
            <h2 className="text-xl font-bold text-secondary">Our Vision</h2>
            <span className="rule-accent mt-3" />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              To become India's most trusted and innovative glass solutions company by transforming
              residential and commercial environments through design, quality and technology.
            </p>
          </div>
          <div className="border border-border bg-background p-7">
            <h2 className="text-xl font-bold text-secondary">Our Mission</h2>
            <span className="rule-accent mt-3" />
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {mission.map((m) => (
                <li key={m} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 bg-primary" aria-hidden="true" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Capabilities"
            title="Manufacturing capabilities & quality commitment"
            description="Every project is driven by our commitment to quality craftsmanship, innovative design, timely delivery and exceptional customer service."
          />
          <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["In-House Manufacturing", "Premium LED mirrors and custom decorative glass are produced in our own facility."],
              ["Custom Glass Design", "Designs developed with advanced processing and finishing techniques."],
              ["Saint-Gobain Materials", "Genuine Saint-Gobain lacquered glass as an authorized dealer."],
              ["End-to-End Execution", "From site measurement through fabrication to final installation."],
              ["Installation & Service Team", "A dedicated team handles fitting and after-installation service."],
              ["Timely Project Management", "Professional project management for on-schedule execution."],
            ].map(([t, d]) => (
              <div key={t} className="bg-background p-6">
                <h3 className="text-base font-bold text-secondary">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-surface">
        <div className="container-page">
          <SectionHeading eyebrow="Leadership" title="Key personnel" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {personnel.map((p) => (
              <article key={p.name} className="border border-border bg-background p-7">
                <h3 className="text-lg font-bold text-secondary">{p.name}</h3>
                <p className="mt-1 text-sm font-semibold text-primary">{p.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <SectionHeading eyebrow="Clients & Sectors" title="Trusted across sectors" description="We work with corporations, institutions, architects, developers and interior design firms across the following sectors." />
          <ul className="mt-8 flex flex-wrap gap-3">
            {industryList.map((i) => (
              <li
                key={i}
                className="border border-border bg-background px-4 py-2 text-sm font-medium text-foreground"
              >
                {i}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </>
  );
}
