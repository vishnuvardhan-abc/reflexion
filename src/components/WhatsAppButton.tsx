import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/config/site";
import { cn } from "@/lib/utils";

type Props = {
  message?: string;
  label?: string;
  className?: string;
  variant?: "solid" | "outline" | "ghost";
  size?: "sm" | "md";
};

/** Reusable WhatsApp link button. Number is configured in src/config/site.ts */
export function WhatsAppButton({
  message,
  label = "WhatsApp Us",
  className,
  variant = "solid",
  size = "md",
}: Props) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        size === "sm" ? "px-3 py-2 text-xs" : "px-5 py-3 text-sm",
        variant === "solid" && "bg-secondary text-secondary-foreground hover:bg-secondary/90",
        variant === "outline" &&
          "border border-border text-foreground hover:border-primary hover:text-primary",
        variant === "ghost" && "text-foreground hover:text-primary",
        className,
      )}
    >
      <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
      {label}
    </a>
  );
}

/** Floating WhatsApp action, visible on every page and every breakpoint. */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Reflexion on WhatsApp"
      className="fixed right-4 bottom-4 z-50 inline-flex size-13 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
    </a>
  );
}
