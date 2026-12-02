import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppButton } from "./WhatsAppButton";
import { site } from "@/config/site";
import newlogo from "@/assets/logo.png";

export const navItems = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Products", to: "/products" },
  { label: "Projects", to: "/projects" },
  { label: "Industries Served", to: "/industries" },
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="hidden border-b border-border bg-secondary lg:block">
        <div className="container-page flex h-9 items-center justify-between text-xs text-secondary-foreground/80">
          <p>{site.motto}</p>
          <div className="flex items-center gap-5">
            <a href={`tel:${site.phones[0]}`} className="hover:text-background">
              {site.phones[0]}
            </a>
            <a href={`mailto:${site.email}`} className="hover:text-background">
              {site.email}
            </a>
          </div>
        </div>
      </div>

      <div className="container-page grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 lg:h-20">
        <div className="flex min-w-0 items-center">
          <Logo />
        </div>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const active =
              item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm font-semibold transition-colors ${
                  active ? "text-primary" : "text-foreground hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <WhatsAppButton size="sm" className="ml-1" />
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-sm border border-border text-secondary lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-border bg-background lg:hidden">
          <nav aria-label="Mobile" className="container-page flex flex-col py-2">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="border-b border-border py-4 text-base font-semibold text-foreground last:border-0 hover:text-primary"
                activeProps={{ className: "text-primary" }}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 py-4">
              <WhatsAppButton className="w-full" />
              <a
                href={`tel:${site.phones[0]}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-border px-5 py-3 text-sm font-semibold"
              >
                <Phone className="size-4" aria-hidden="true" /> {site.phones[0]}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
