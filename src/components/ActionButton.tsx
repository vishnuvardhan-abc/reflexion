import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60";

const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-brand-dark",
  dark: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
  outline:
    "border border-border bg-background text-foreground hover:border-primary hover:text-primary",
  outlineLight:
    "border border-background/40 text-background hover:bg-background hover:text-secondary",
} as const;

const sizes = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-sm sm:text-base",
} as const;

type Common = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
  withArrow?: boolean;
  children: React.ReactNode;
};

export function ActionButton({
  variant = "primary",
  size = "md",
  className,
  withArrow,
  children,
  ...props
}: Common & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
      {withArrow && <ArrowRight className="size-4" aria-hidden="true" />}
    </button>
  );
}

export function ActionLink({
  to,
  variant = "primary",
  size = "md",
  className,
  withArrow,
  children,
}: Common & { to: string }) {
  return (
    <Link
      to={to}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      {children}
      {withArrow && <ArrowRight className="size-4" aria-hidden="true" />}
    </Link>
  );
}
