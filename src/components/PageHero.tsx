export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="border-b border-border bg-secondary">
      <div className="container-page py-12 md:py-16">
        <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-bold text-background sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-background/75 sm:text-base">
          {description}
        </p>
      </div>
    </section>
  );
}
