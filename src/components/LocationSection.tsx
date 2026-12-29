import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import type { ClinicConfig } from "@/config/clinic";
import { buildWhatsAppUrl } from "@/config/clinic";
import { SocialIcon } from "@/lib/icons";

interface LocationSectionProps {
  config: ClinicConfig;
}

export function LocationSection({ config }: LocationSectionProps) {
  const { location, contact } = config;
  if (location.enabled === false) return null;

  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    location.whatsappCta.whatsappMessage ?? contact.defaultWhatsappMessage
  );

  return (
    <section
      id={location.id}
      className="bg-clinic-bg py-16 sm:py-20 lg:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {location.eyebrow ? (
            <p className="text-xs font-semibold uppercase tracking-wider text-clinic-primary">
              {location.eyebrow}
            </p>
          ) : null}
          <h2 className="mt-2 font-heading text-2xl font-bold leading-tight tracking-tight text-clinic-text sm:text-3xl lg:text-4xl">
            {location.title}
          </h2>
          {location.subtitle ? (
            <p className="mt-3 text-base leading-relaxed text-clinic-muted sm:text-lg">
              {location.subtitle}
            </p>
          ) : null}
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-clinic-border bg-clinic-surface p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-clinic-primary-soft text-clinic-primary">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-clinic-text">
                    {location.addressLabel}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-clinic-muted sm:text-base">
                    {location.address.fullDisplay}
                  </p>
                  {location.address.reference ? (
                    <p className="mt-1 text-xs text-clinic-muted">
                      {location.address.reference}
                    </p>
                  ) : null}
                  {location.parkingInfo ? (
                    <p className="mt-1 text-xs text-clinic-muted">
                      {location.parkingInfo}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-clinic-primary-soft text-clinic-primary">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-clinic-text">
                    {location.hoursLabel}
                  </h3>
                  <ul className="mt-1 space-y-1 text-sm text-clinic-muted sm:text-base">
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

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-clinic-primary-soft text-clinic-primary">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-clinic-text">
                    {location.contactLabel}
                  </h3>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm font-semibold text-clinic-primary hover:underline sm:text-base"
                  >
                    {contact.phoneDisplay}
                  </a>
                  {contact.socials.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {contact.socials.map((social) => (
                        <a
                          key={social.url}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-clinic-border bg-clinic-bg px-3.5 text-xs font-semibold text-clinic-text transition-colors hover:border-clinic-primary/30 hover:text-clinic-primary sm:text-sm"
                        >
                          <SocialIcon
                            platform={social.platform}
                            className="h-4 w-4 text-clinic-primary"
                          />
                          <span>{social.handle}</span>
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-clinic-border pt-6 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-clinic-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-clinic-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinic-primary focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{location.whatsappCta.label}</span>
              </a>

              <a
                href={location.map.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-clinic-border bg-clinic-surface px-4 text-sm font-semibold text-clinic-text transition-colors hover:border-clinic-primary/30 hover:text-clinic-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinic-primary focus-visible:ring-offset-2"
              >
                <span>{location.map.directionsLabel}</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="min-h-[320px] overflow-hidden rounded-2xl border border-clinic-border bg-clinic-primary-soft shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] lg:col-span-7 lg:min-h-[420px]">
            <iframe
              src={location.map.embedUrl}
              title={location.map.title}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[320px] w-full border-0 lg:min-h-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
