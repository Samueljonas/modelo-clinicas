import { MapPin, Phone } from "lucide-react";
import type { ClinicConfig } from "@/config/clinic";
import { buildWhatsAppUrl } from "@/config/clinic";
import { ClinicIcon, SocialIcon } from "@/lib/icons";

interface FooterProps {
  config: ClinicConfig;
}

export function Footer({ config }: FooterProps) {
  const { brand, navigation, contact, location, footer } = config;
  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    contact.defaultWhatsappMessage
  );

  return (
    <footer className="border-t border-clinic-border bg-clinic-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-clinic-primary-soft text-clinic-primary">
                <ClinicIcon name={brand.logo.icon} className="h-5 w-5" />
              </span>
              <span className="font-heading text-base font-bold text-clinic-text">
                {brand.name}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-clinic-muted">
              {footer.description}
            </p>
            <p className="mt-3 text-xs font-medium text-clinic-muted">
              {brand.registrationNotice}
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-clinic-text">
              {footer.quickLinksTitle}
            </h3>
            <ul className="mt-3 space-y-2">
              {navigation.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-clinic-muted transition-colors hover:text-clinic-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-clinic-text">
              {footer.contactTitle}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-clinic-muted">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-clinic-primary"
                >
                  <Phone className="h-4 w-4 text-clinic-primary" aria-hidden="true" />
                  <span>{contact.phoneDisplay}</span>
                </a>
              </li>
              {contact.socials.map((social) => (
                <li key={social.url}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-clinic-primary"
                  >
                    <SocialIcon
                      platform={social.platform}
                      className="h-4 w-4 text-clinic-primary"
                    />
                    <span>{social.handle}</span>
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clinic-primary" aria-hidden="true" />
                <span>
                  {location.address.city} - {location.address.state}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-clinic-text">
              {footer.hoursTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-clinic-muted">
              {location.hours.map((item) => (
                <li key={item.days}>
                  <span className="font-medium text-clinic-text">
                    {item.days}:
                  </span>{" "}
                  {item.time}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-clinic-border pt-6 text-center text-xs text-clinic-muted sm:flex-row sm:text-left">
          <p>
            © {footer.copyrightYear} {brand.name}. {footer.copyrightSuffix}
          </p>

          {footer.credits.enabled ? (
            <p>
              {footer.credits.prefix}{" "}
              {footer.credits.authorUrl ? (
                <a
                  href={footer.credits.authorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-clinic-text transition-colors hover:text-clinic-primary"
                >
                  {footer.credits.authorName}
                </a>
              ) : (
                <span className="font-medium text-clinic-text">
                  {footer.credits.authorName}
                </span>
              )}
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
