import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Mail, MapPin, Phone, Clock, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ActionButton } from "@/components/ActionButton";
import { site, fullAddress, whatsappLink } from "@/config/site";

const title = "Contact Reflexion | Glass Manufacturer in Hyderabad";
const description =
  "Contact Reflexion for architectural and interior glass solutions in Hyderabad. Call, email or send an enquiry for glass products, partitions, LED mirrors and installation.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact;
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  company: z.string().trim().max(120).optional(),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  requirement: z.string().trim().min(1, "Please select a requirement"),
  message: z.string().trim().min(10, "Please add a few details").max(1000),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const requirements = [
  "Shower Cubicles",
  "LED Mirrors",
  "Kitchen / Wardrobe Glass Shutters",
  "Glass Partitions",
  "Back Painted Wall Panelling",
  "Decorative & Designer Glass",
  "Other",
];

const inputClass =
  "mt-1.5 w-full rounded-sm border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20";

function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const values = Object.fromEntries(form) as Record<string, string>;
    const result = schema.safeParse(values);
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        next[issue.path[0] as keyof Errors] = issue.message;
      }
      setErrors(next);
      setSent(false);
      return;
    }
    setErrors({});
    setSent(true);
    // Enquiry is forwarded through WhatsApp so no backend is required.
    window.open(
      whatsappLink(
        `Hello Reflexion, enquiry from ${result.data.name}${
          result.data.company ? ` (${result.data.company})` : ""
        }.\nPhone: ${result.data.phone}\nEmail: ${result.data.email}\nRequirement: ${result.data.requirement}\nMessage: ${result.data.message}`,
      ),
      "_blank",
      "noopener",
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact Reflexion"
        description="Tell us about your glass requirement and our team will get back to you with the right solution."
      />

      <section className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,1fr)_1.15fr] lg:gap-16">
          <div>
            <h2 className="text-xl font-bold text-secondary">Contact Information</h2>
            <span className="rule-accent mt-3" />
            <ul className="mt-6 space-y-6 text-sm">
              <li className="flex gap-4">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-semibold text-secondary">Address</p>
                  <p className="mt-1 text-muted-foreground">{fullAddress}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-semibold text-secondary">Phone</p>
                  <p className="mt-1 flex flex-wrap gap-x-3 text-muted-foreground">
                    {site.phones.map((p) => (
                      <a key={p} href={`tel:${p}`} className="hover:text-primary">
                        {p}
                      </a>
                    ))}
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-semibold text-secondary">Email</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-1 block break-all text-muted-foreground hover:text-primary"
                  >
                    {site.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="min-w-0">
                  {/* Business hours are a placeholder — edit in src/config/site.ts */}
                  <p className="font-semibold text-secondary">Business Hours</p>
                  <p className="mt-1 text-muted-foreground">{site.businessHours}</p>
                </div>
              </li>
            </ul>
            <WhatsAppButton className="mt-8 w-full sm:w-auto" label="WhatsApp Reflexion" />
          </div>

          <div className="border border-border bg-card p-6 sm:p-8">
            <h2 className="text-xl font-bold text-secondary">Send an Enquiry</h2>
            <span className="rule-accent mt-3" />
            <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-sm font-semibold text-secondary">
                  Name *
                </label>
                <input id="name" name="name" className={inputClass} autoComplete="name" />
                {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="company" className="text-sm font-semibold text-secondary">
                  Company Name
                </label>
                <input id="company" name="company" className={inputClass} autoComplete="organization" />
              </div>
              <div>
                <label htmlFor="phone" className="text-sm font-semibold text-secondary">
                  Phone Number *
                </label>
                <input id="phone" name="phone" type="tel" className={inputClass} autoComplete="tel" />
                {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-semibold text-secondary">
                  Email *
                </label>
                <input id="email" name="email" type="email" className={inputClass} autoComplete="email" />
                {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="requirement" className="text-sm font-semibold text-secondary">
                  Requirement *
                </label>
                <select id="requirement" name="requirement" defaultValue="" className={inputClass}>
                  <option value="" disabled>
                    Select a requirement
                  </option>
                  {requirements.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                {errors.requirement && (
                  <p className="mt-1 text-xs text-destructive">{errors.requirement}</p>
                )}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="text-sm font-semibold text-secondary">
                  Message *
                </label>
                <textarea id="message" name="message" rows={5} className={inputClass} />
                {errors.message && (
                  <p className="mt-1 text-xs text-destructive">{errors.message}</p>
                )}
              </div>
              <div className="sm:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ActionButton type="submit" size="lg" className="w-full sm:w-auto">
                  Send Enquiry
                </ActionButton>
                {sent && (
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
                    Opening WhatsApp with your enquiry…
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
