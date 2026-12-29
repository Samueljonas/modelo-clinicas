import type { ClinicConfig } from "@/config/clinic";
import { SafeImage } from "@/components/SafeImage";

interface TeamSectionProps {
  config: ClinicConfig;
}

export function TeamSection({ config }: TeamSectionProps) {
  const { team } = config;
  if (team.enabled === false) return null;

  return (
    <section
      id={team.id}
      className="bg-clinic-surface py-16 sm:py-20 lg:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {team.eyebrow ? (
            <p className="text-xs font-semibold uppercase tracking-wider text-clinic-primary">
              {team.eyebrow}
            </p>
          ) : null}
          <h2 className="mt-2 font-heading text-2xl font-bold leading-tight tracking-tight text-clinic-text sm:text-3xl lg:text-4xl">
            {team.title}
          </h2>
          {team.subtitle ? (
            <p className="mt-4 text-base leading-relaxed text-clinic-muted sm:text-lg">
              {team.subtitle}
            </p>
          ) : null}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {team.members.map((member) => (
            <article
              key={member.registration}
              className="overflow-hidden rounded-2xl border border-clinic-border bg-clinic-surface shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-clinic-primary/30"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-clinic-primary-soft">
                <SafeImage
                  src={member.photo.src}
                  alt={member.photo.alt}
                  fallbackVariant={member.photo.fallbackVariant ?? "doctor"}
                  fallbackInitials={member.photo.fallbackInitials}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="p-6">
                <span className="inline-block rounded-full bg-clinic-primary-soft px-3 py-1 text-xs font-semibold text-clinic-primary">
                  {member.registration}
                </span>
                <h3 className="mt-3 font-heading text-lg font-semibold text-clinic-text sm:text-xl">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-clinic-primary">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-clinic-muted">
                  {member.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
