import { createFileRoute } from "@tanstack/react-router";
import facilityImg from "@/assets/facility.png";
import facility2Img from "@/assets/facility-2.png";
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
    bio: "With 25 years of extensive experience in the glass industry, Mr. Rajan Kumar has worked with leading glass manufacturers, including Saint-Gobain, and has built a distinguished career spanning sales, customer relationships and business development. Having risen from a Sales Officer to National Sales Head, he brings deep, hands-on understanding of the glass industry, its products, applications and evolving customer needs. His strong ability to understand the customer’s perspective and translate it into the right glass solution enables him to consistently deliver value, build lasting relationships and earn customer trust. His industry expertise and customer-centric approach are a key strength in helping Reflexion deliver superior solutions and create a differentiated customer experience in today’s highly competitive market.",
  },
  {
    name: "Mr. Siddharth Gangal",
    role: "Partner",
    bio: "A young entrepreneur with a strong passion for solving customer problems through technological and digital interventions, Mr. Siddharth Gangal brings a fresh, innovative and customer-centric approach to the business. He believes in putting himself in the customer’s shoes, understanding their needs and challenges, and developing cost-effective, practical and lasting solutions that create genuine value. His natural inquisitiveness and constant pursuit of new technologies, innovative applications and modern, trend-setting products keeps Reflexion at the forefront of the industry and helps the company stay ahead of the competition. He leads business development, customer relationships and strategic growth initiatives, further expanding Reflexion’s presence across residential and commercial markets while strengthening its commitment to innovation and an exceptional customer experience.",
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
              className=" h-[550px] w-full border border-border object-cover"
            />
            {/* <img
              src={facility2Img}
              alt="Architectural glass solutions installed in a corporate office"
              loading="lazy"
              width={1000}
              height={700}
              className="w-full border border-border object-cover"
            /> */}
          </div>
        </div>
      </section>

      <section className="section-y bg-surface">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div className="border border-border bg-background p-7">
            <h2 className="text-xl font-bold text-secondary">Our Vision</h2>
            <span className="rule-accent mt-3" />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              To be the most trusted name in innovative glass solutions, creating inspiring spaces through design excellence, craftsmanship, technology and an exceptional customer experience.
            </p>
          </div>
          <div className="border border-border bg-background p-7">
            <h2 className="text-xl font-bold text-secondary">Our Mission</h2>
            <span className="rule-accent mt-3" />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              We transform spaces with high-quality, innovative and aesthetically superior glass solutions, delivered with precision, professionalism and reliability. We build lasting relationships based on trust and an exceptional customer experience, partnering closely with architects, designers, builders and customers. Through continuous improvement in our products, processes, technology and capabilities, we strive to create superior and lasting value for our customers and stakeholders.

           </p>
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
              ["Installation & Service Team", "A dedicated team handles fitting and after sales -installation service."],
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
