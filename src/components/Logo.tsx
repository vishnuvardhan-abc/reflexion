import { Link } from "@tanstack/react-router";
import { site } from "@/config/site";

/**
 * PLACEHOLDER LOGO — replace the markup below with an <img> of the real
 * Reflexion logo when it is ready. This is the only place to change it.
 */
export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  return (
    <Link
      to="/"
      aria-label={`${site.legalName} home`}
      className="group inline-flex items-baseline gap-[0.15em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <span
        className={`font-display text-xl font-extrabold tracking-[0.18em] sm:text-2xl ${
          variant === "light" ? "text-background" : "text-secondary"
        }`}
      >
        REFLEXI
      </span>
      <span className="font-display text-xl font-extrabold tracking-[0.18em] text-primary sm:text-2xl">
        ON
      </span>
    </Link>
  );
}
