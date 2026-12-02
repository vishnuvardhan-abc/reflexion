import { createFileRoute } from "@tanstack/react-router";
import facilityImg from "@/assets/facility.png";
import facility2Img from "@/assets/facility-2.png";
import corporateImg from "@/assets/industry-corporate.jpg";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { industryList } from "@/data/industries";

import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

const title = "About Reflexion | Architectural Glass Specialists in Hyderabad";
const description =
  " Learn about Reflexion, established in Hyderabad in 2007, delivering architectural and interior glass solutions for residential and commercial spaces.";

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
    bio: " With extensive experience in the glass industry, Rajan Kumar brings material knowledge, customer relationships and practical project understanding to Reflexion. His focus is on identifying suitable solutions, maintaining quality and building long-term client partnerships.",
  },
  {
    name: "Mr. Siddharth Gangal",
    role: "Partner",
    bio: "Siddharth brings a design-led and customer-focused approach to the business, with an emphasis on developing practical glass solutions, strengthening client relationships and growing Reflexion’s residential and commercial work.",
  },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="ABOUT REFLEXION"
        description=" Thoughtful Glass Solutions. Built on Experience."
      />

      <section className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Company Overview" title="Nearly two decades of glass expertise" />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                Established in 2007, Over the years, we have built our work around understanding the project, selecting the right materials and paying attention to the details that shape the final result. From residential interiors to commercial offices and institutional environments, we work to make glass a purposeful part of the space not simply a finishing material.
              </p>
              <p>
                For nearly two decades, we have partnered with architects, interior designers,
                builders, contractors and corporate clients to create functional, elegant and
                innovative glass installations that enhance modern living and workspaces.
              </p>
              
              <p>
                As an authorised dealer for Saint-Gobain lacquered glass, Reflexion offers access to established materials alongside custom decorative glass applications and LED mirrors manufactured in-house. Our team supports projects from initial discussions and measurements through fabrication, installation and handover.
              </p>

              <p>
                With a strong focus on quality, precision and customer satisfaction, Reflexion has
                successfully completed over 700+ residential projects and 1000+ commercial office
                projects, making us a trusted name in the industry.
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
              To be a trusted name in architectural and interior glass solutions, recognised for thoughtful design, dependable execution and lasting client relationships.
            </p>
          </div>
          <div className="border border-border bg-background p-7">
            <h2 className="text-xl font-bold text-secondary">Our Mission</h2>
            <span className="rule-accent mt-3" />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              To transform spaces through high-quality glass solutions, combining material knowledge, customisation and precise project execution. We aim to make every project easier for our clients through clear communication, dependable service and attention to detail.

           </p>
          </div>
        </div>
      </section>

      {/* <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Capabilities"
            title="Our capabilities & quality commitment"
            description="Every project is driven by our commitment to quality craftsmanship, innovative design, timely delivery and exceptional customer service."
          />
          <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["In-House LED Mirror Manufacturing", "Custom sizes, lighting and functional options."],
              ["Custom Decorative Glass", "Printed, textured and other design-led applications developed around project requirements."],
              ["Saint-Gobain Lacquered Glass", "Genuine products supplied in line with current authorisation."],
              ["End-to-End Execution", "Support from site measurement and coordination through fabrication and final installation."],
              ["Installation and Service", "A dedicated team for fitting and post-installation support."],
              ["Project Coordination", "Clear communication and practical scheduling throughout the project."],
              
            ].map(([t, d]) => (
              <div key={t} className="bg-background p-6">
                <h3 className="text-base font-bold text-secondary">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* new transition */}


      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Capabilities"
            title="Our capabilities & quality commitment"
            description="Every project is driven by our commitment to quality craftsmanship, innovative design, timely delivery and exceptional customer service."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["In-House LED Mirror Manufacturing", "Custom sizes, lighting and functional options."],
              ["Custom Decorative Glass", "Printed, textured and other design-led applications developed around project requirements."],
              ["Saint-Gobain Lacquered Glass", "Genuine products supplied in line with current authorisation."],
              ["End-to-End Execution", "Support from site measurement and coordination through fabrication and final installation."],
              ["Installation and Service", "A dedicated team for fitting and post-installation support."],
              ["Project Coordination", "Clear communication and practical scheduling throughout the project."],
            ].map(([t, d]) => (
              <div
                key={t}
                className="group rounded-2xl border border-border bg-background p-7
          transition-all duration-300 ease-out
          hover:-translate-y-1 hover:border-[#111111]
          hover:bg-[#111111] hover:shadow-xl"
              >
                <h3 className="text-base font-bold text-secondary transition-colors duration-300 group-hover:text-white">
                  {t}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-gray-300">
                  {d}
                </p>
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


      {/* <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Clients & Sectors"
            title="Trusted across sectors"
            description="We work with corporate teams, institutions, architects, developers and interior design firms across a range of environments."
          />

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

          <div className="mt-10">
            <Link
              to="/industries"
              className="inline-flex items-center gap-2 border border-border bg-background px-5 py-3 text-sm font-semibold text-secondary transition-colors hover:border-primary hover:text-primary"
            >
              Explore Industries Served
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section> */}

      

      {/* new transition */}


      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Clients & Sectors"
            title="Trusted across sectors"
            description="We work with corporate teams, institutions, architects, developers and interior design firms across a range of environments."
          />

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industryList.map((i) => (
              <li
                key={i}
                className="group flex items-center rounded-2xl border border-border bg-background px-6 py-5 text-sm font-semibold text-foreground
          transition-all duration-300 ease-out
          hover:-translate-y-1 hover:border-[#111111]
          hover:bg-[#111111] hover:text-white hover:shadow-xl"
              >
                {i}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Link
              to="/industries"
              className="group inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold text-secondary
        transition-all duration-300 ease-out
        hover:-translate-y-1 hover:border-[#111111]
        hover:bg-[#111111] hover:text-white hover:shadow-lg"
            >
              Explore Industries Served
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>



      <CTASection
        title="Looking for a Reliable Glass Partner?"
        description="Tell us about your space, design intent or project requirement. We’ll help you explore the right glass solution."
      />


      
    </>
  );
}
