import { ArrowRight, MessageCircle, Star } from "lucide-react";
import type { ClinicConfig } from "@/config/clinic";
import { buildWhatsAppUrl } from "@/config/clinic";
import { ClinicIcon } from "@/lib/icons";
import { SafeImage } from "@/components/SafeImage";

interface HeroSectionProps {
  config: ClinicConfig;
}

export function HeroSection({ config }: HeroSectionProps) {
  const { hero, contact } = config;
  const primaryUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    hero.primaryCta.whatsappMessage ?? contact.defaultWhatsappMessage
  );

  return (
    <section
      id={hero.id}
      className="relative overflow-hidden bg-clinic-bg pb-16 pt-10 sm:pb-20 sm:pt-14 lg:py-24 scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-clinic-primary-soft/80 to-transparent"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-clinic-primary/15 bg-clinic-primary-soft px-3.5 py-1.5 text-xs font-semibold text-clinic-primary sm:text-sm">
            <ClinicIcon name={hero.badge.icon} className="h-4 w-4 shrink-0" />
            <span>{hero.badge.text}</span>
          </div>

          <h1 className="mt-5 font-heading text-3xl font-bold leading-[1.12] tracking-tight text-clinic-text sm:text-4xl lg:text-5xl">
            {hero.headline}{" "}
            {hero.headlineHighlight ? (
              <span className="text-clinic-primary">{hero.headlineHighlight}</span>
            ) : null}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-clinic-muted sm:text-lg">
            {hero.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-clinic-primary px-6 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-clinic-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinic-primary focus-visible:ring-offset-2 sm:text-base"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{hero.primaryCta.label}</span>
            </a>

            <a
              href={hero.secondaryCta.href}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-clinic-border bg-clinic-surface px-6 text-sm font-semibold text-clinic-text transition-all duration-200 hover:border-clinic-primary/30 hover:bg-clinic-primary-soft/50 hover:text-clinic-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinic-primary focus-visible:ring-offset-2 sm:text-base"
            >
              <span>{hero.secondaryCta.label}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-sm text-clinic-muted">
            <div
              className="flex items-center gap-0.5 text-clinic-star"
              aria-label={`Avaliação ${hero.socialProof.rating} de 5 estrelas`}
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="h-4 w-4 fill-current"
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="text-xs sm:text-sm">
              <strong className="font-semibold text-clinic-text">
                {hero.socialProof.rating}
              </strong>{" "}
              {hero.socialProof.text}
            </p>
          </div>
        </div>

        <div className="relative pb-6 sm:pb-8 lg:col-span-6 lg:pb-0">
          <div className="overflow-hidden rounded-2xl border border-clinic-border bg-clinic-primary-soft shadow-[0_1px_3px_rgba(15,23,42,0.04),0_12px_32px_-12px_rgba(15,23,42,0.12)]">
            <div className="aspect-[4/3] w-full sm:aspect-[16/11] lg:aspect-[4/4.2]">
              <SafeImage
                src={hero.image.src}
                alt={hero.image.alt}
                fallbackVariant={hero.image.fallbackVariant ?? "clinic"}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="absolute bottom-0 left-4 right-4 rounded-2xl border border-clinic-border bg-clinic-surface/95 p-4 shadow-lg backdrop-blur-md sm:bottom-4 sm:left-6 sm:right-auto sm:max-w-xs lg:-bottom-5 lg:-left-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-clinic-primary-soft text-clinic-primary">
                <ClinicIcon
                  name={hero.image.floatingCard.icon}
                  className="h-5 w-5"
                />
              </span>
              <div>
                <p className="font-heading text-sm font-semibold text-clinic-text">
                  {hero.image.floatingCard.title}
                </p>
                <p className="text-xs text-clinic-muted">
                  {hero.image.floatingCard.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
