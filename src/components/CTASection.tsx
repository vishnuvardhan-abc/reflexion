import { ActionLink } from "./ActionButton";
import { WhatsAppButton } from "./WhatsAppButton";

export function CTASection({
  title = "Looking for reliable glass solutions?",
  description = "Talk to the Reflexion team about your residential or commercial glass requirement — we handle measurement, fabrication and installation end to end.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container-page flex flex-col items-start gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-16">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
            {description}
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ActionLink to="/contact" variant="dark" size="lg" className="w-full sm:w-auto">
            Contact Reflexion
          </ActionLink>
          <WhatsAppButton
            variant="outline"
            className="w-full border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground hover:text-primary sm:w-auto"
          />
        </div>
      </div>
    </section>
  );
}
