import { Link } from "@tanstack/react-router";
import { site } from "@/config/site";
import logo from "@/assets/Reflexion logo.png";

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  return (
    <Link
      to="/"
      aria-label={`${site.legalName} home`}
      className="group inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <img
        src={logo}
        alt={`${site.legalName} logo`}
        className="h-14 w-auto object-contain sm:h-16 lg:h-20"
      />
    </Link>
  );
}