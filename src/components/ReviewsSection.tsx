import { Star } from "lucide-react";
import type { ClinicConfig } from "@/config/clinic";

interface ReviewsSectionProps {
  config: ClinicConfig;
}

export function ReviewsSection({ config }: ReviewsSectionProps) {
  const { reviews } = config;
  if (reviews.enabled === false) return null;

  return (
    <section
      id={reviews.id}
      className="bg-clinic-bg py-16 sm:py-20 lg:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            {reviews.eyebrow ? (
              <p className="text-xs font-semibold uppercase tracking-wider text-clinic-primary">
                {reviews.eyebrow}
              </p>
            ) : null}
            <h2 className="mt-2 font-heading text-2xl font-bold leading-tight tracking-tight text-clinic-text sm:text-3xl lg:text-4xl">
              {reviews.title}
            </h2>
            {reviews.subtitle ? (
              <p className="mt-3 text-base leading-relaxed text-clinic-muted sm:text-lg">
                {reviews.subtitle}
              </p>
            ) : null}
          </div>

          <div className="inline-flex items-center gap-4 self-start rounded-2xl border border-clinic-border bg-clinic-surface px-5 py-4 shadow-sm md:self-auto">
            <div>
              <p className="font-heading text-2xl font-bold leading-none text-clinic-text">
                {reviews.googleSummary.rating}
              </p>
              <div
                className="mt-1.5 flex items-center gap-0.5 text-clinic-star"
                aria-label={`Nota ${reviews.googleSummary.rating} de 5`}
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="h-3.5 w-3.5 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
            <div className="border-l border-clinic-border pl-4">
              <p className="text-sm font-semibold text-clinic-text">
                {reviews.googleSummary.badgeText}
              </p>
              <p className="text-xs text-clinic-muted">
                {reviews.googleSummary.totalReviewsLabel}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviews.items.map((review) => (
            <article
              key={`${review.author}-${review.date}`}
              className="flex flex-col justify-between rounded-2xl border border-clinic-border bg-clinic-surface p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-clinic-star"
                    aria-label={`${review.rating} de 5 estrelas`}
                  >
                    {Array.from({ length: review.rating }).map((_, index) => (
                      <Star
                        key={index}
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="rounded-full bg-clinic-bg px-2.5 py-0.5 text-xs font-medium text-clinic-muted">
                    {reviews.googleSummary.sourceLabel}
                  </span>
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-clinic-text/90 sm:text-base">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-clinic-border/70 pt-4">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-clinic-primary-soft font-heading text-sm font-bold text-clinic-primary"
                >
                  {review.avatarInitials}
                </span>
                <div>
                  <p className="font-heading text-sm font-semibold text-clinic-text">
                    {review.author}
                  </p>
                  <p className="text-xs text-clinic-muted">
                    {review.treatment ? `${review.treatment} • ` : ""}
                    {review.date}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
