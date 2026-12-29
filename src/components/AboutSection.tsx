import type { ClinicConfig } from "@/config/clinic";
import { ClinicIcon } from "@/lib/icons";
import { SafeImage } from "@/components/SafeImage";

interface AboutSectionProps {
  config: ClinicConfig;
}

export function AboutSection({ config }: AboutSectionProps) {
  const { about } = config;
  if (about.enabled === false) return null;

  return (
    <section
      id={about.id}
      className="bg-clinic-bg py-16 sm:py-20 lg:py-24 scroll-mt-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-clinic-border bg-clinic-primary-soft shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)]">
            <div className="aspect-[4/3] w-full">
              <SafeImage
                src={about.image.src}
                alt={about.image.alt}
                fallbackVariant={about.image.fallbackVariant ?? "clinic"}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {about.metrics.length > 0 ? (
            <div className="mt-4 grid grid-cols-3 gap-3">
              {about.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-clinic-border bg-clinic-surface p-3.5 text-center sm:p-4"
                >
                  <p className="font-heading text-lg font-bold text-clinic-primary sm:text-xl">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-xs text-clinic-muted">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-6">
          {about.eyebrow ? (
            <p className="text-xs font-semibold uppercase tracking-wider text-clinic-primary">
              {about.eyebrow}
            </p>
          ) : null}
          <h2 className="mt-2 font-heading text-2xl font-bold leading-tight tracking-tight text-clinic-text sm:text-3xl lg:text-4xl">
            {about.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-clinic-muted sm:text-lg">
            {about.description}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {about.differentials.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-clinic-border bg-clinic-surface p-5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-clinic-primary-soft text-clinic-primary">
                  <ClinicIcon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-3.5 font-heading text-base font-semibold text-clinic-text">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-clinic-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
