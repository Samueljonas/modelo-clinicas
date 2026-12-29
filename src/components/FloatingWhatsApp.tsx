import { MessageCircle } from "lucide-react";
import type { ClinicConfig } from "@/config/clinic";
import { buildWhatsAppUrl } from "@/config/clinic";

interface FloatingWhatsAppProps {
  config: ClinicConfig;
}

export function FloatingWhatsApp({ config }: FloatingWhatsAppProps) {
  const { contact } = config;
  if (!contact.floatingButton.enabled) return null;

  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    contact.floatingButton.whatsappMessage ?? contact.defaultWhatsappMessage
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={contact.floatingButton.ariaLabel}
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 items-center justify-center gap-2 rounded-full bg-clinic-accent text-white shadow-lg shadow-clinic-accent/25 transition-all duration-200 hover:scale-[1.03] hover:bg-clinic-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinic-accent focus-visible:ring-offset-2 sm:bottom-6 sm:right-6 sm:h-12 sm:w-auto sm:px-5"
    >
      <MessageCircle className="h-6 w-6 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
      <span className="hidden text-sm font-semibold sm:inline">
        {contact.floatingButton.label}
      </span>
    </a>
  );
}
