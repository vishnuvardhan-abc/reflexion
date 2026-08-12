import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { navItems } from "./Header";
import { WhatsAppButton } from "./WhatsAppButton";
import { site, fullAddress } from "@/config/site";
import { products } from "@/data/products";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="mt-auto bg-secondary text-secondary-foreground">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div>
          <span className="font-display text-xl font-extrabold tracking-[0.18em]">
            REFLEXI<span className="text-primary">ON</span>
          </span>
          <p className="mt-4 text-sm leading-relaxed text-secondary-foreground/70">
            Reflexion is a Hyderabad-based specialist in architectural and interior
            glass solutions for residential, commercial and institutional spaces,
            delivering glass products and installations since {site.since}.
          </p>
          <WhatsAppButton
            variant="outline"
            size="sm"
            className="mt-5 border-secondary-foreground/25 text-secondary-foreground hover:border-primary hover:text-primary"
          />
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-[0.16em] uppercase">Quick Links</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-secondary-foreground/70">
            {navItems.map((i) => (
              <li key={i.to}>
                <Link to={i.to} className="hover:text-primary">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-[0.16em] uppercase">Products</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-secondary-foreground/70">
            {products.slice(0, 5).map((p) => (
              <li key={p.slug}>
                <Link to="/products/$slug" params={{ slug: p.slug }} className="hover:text-primary">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-7 text-sm font-bold tracking-[0.16em] uppercase">Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-secondary-foreground/70">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to="/services" hash={s.slug} className="hover:text-primary">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-[0.16em] uppercase">Contact</h2>
          <ul className="mt-4 space-y-3.5 text-sm text-secondary-foreground/70">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{fullAddress}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="flex flex-wrap gap-x-2">
                {site.phones.map((p) => (
                  <a key={p} href={`tel:${p}`} className="hover:text-primary">
                    {p}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-primary">
                {site.email}
              </a>
            </li>
          </ul>
          {site.social.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-4 text-sm">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="border-t border-secondary-foreground/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-secondary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Reflexion. All Rights Reserved.</p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
