import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { ClinicConfig } from "@/config/clinic";
import { buildTreatmentWhatsAppUrl } from "@/config/clinic";
import { ClinicIcon } from "@/lib/icons";

interface TreatmentsSectionProps {
  config: ClinicConfig;
}

export function TreatmentsSection({ config }: TreatmentsSectionProps) {
  const { treatments } = config;
  if (treatments.enabled === false) return null;

  return (
    <section
      id={treatments.id}
      className="bg-clinic-surface py-16 sm:py-20 lg:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {treatments.eyebrow ? (
            <p className="text-xs font-semibold uppercase tracking-wider text-clinic-primary">
              {treatments.eyebrow}
            </p>
          ) : null}
          <h2 className="mt-2 font-heading text-2xl font-bold leading-tight tracking-tight text-clinic-text sm:text-3xl lg:text-4xl">
            {treatments.title}
          </h2>
          {treatments.subtitle ? (
            <p className="mt-4 text-base leading-relaxed text-clinic-muted sm:text-lg">
              {treatments.subtitle}
            </p>
          ) : null}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.items.map((item) => {
            const whatsappUrl = buildTreatmentWhatsAppUrl(config, item);

            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-clinic-border bg-clinic-bg/60 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-clinic-primary/30 hover:bg-clinic-surface hover:shadow-[0_12px_32px_-12px_rgba(15,118,110,0.14)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-clinic-primary-soft text-clinic-primary transition-colors group-hover:bg-clinic-primary group-hover:text-white">
                      <ClinicIcon name={item.icon} className="h-6 w-6" />
                    </span>
                    {item.tag ? (
                      <span className="rounded-full bg-clinic-primary-soft px-3 py-1 text-xs font-semibold text-clinic-primary">
                        {item.tag}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-5 font-heading text-lg font-semibold leading-snug text-clinic-text sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-clinic-muted sm:text-base">
                    {item.shortDescription}
                  </p>
                </div>

                <div className="mt-6 border-t border-clinic-border/70 pt-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-clinic-primary transition-colors hover:text-clinic-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinic-primary focus-visible:ring-offset-2 rounded-lg"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.ctaLabel ?? treatments.defaultCtaLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
