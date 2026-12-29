"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import type { ClinicConfig } from "@/config/clinic";
import { buildWhatsAppUrl } from "@/config/clinic";

interface FaqSectionProps {
  config: ClinicConfig;
}

export function FaqSection({ config }: FaqSectionProps) {
  const { faq, contact } = config;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (faq.enabled === false) return null;

  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    faq.bottomCta.cta.whatsappMessage ?? contact.defaultWhatsappMessage
  );

  return (
    <section
      id={faq.id}
      className="bg-clinic-surface py-16 sm:py-20 lg:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {faq.eyebrow ? (
            <p className="text-xs font-semibold uppercase tracking-wider text-clinic-primary">
              {faq.eyebrow}
            </p>
          ) : null}
          <h2 className="mt-2 font-heading text-2xl font-bold leading-tight tracking-tight text-clinic-text sm:text-3xl lg:text-4xl">
            {faq.title}
          </h2>
          {faq.subtitle ? (
            <p className="mt-3 text-base leading-relaxed text-clinic-muted sm:text-lg">
              {faq.subtitle}
            </p>
          ) : null}
        </div>

        <div className="mt-10 space-y-3">
          {faq.items.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-clinic-border bg-clinic-bg/40 transition-colors hover:border-clinic-primary/30"
              >
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-semibold text-clinic-text transition-colors hover:text-clinic-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-clinic-primary sm:px-6"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-clinic-primary transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-clinic-muted sm:px-6 sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-clinic-border bg-clinic-primary-soft/60 p-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm font-medium text-clinic-text sm:text-base">
            {faq.bottomCta.text}
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-clinic-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-clinic-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinic-primary focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{faq.bottomCta.cta.label}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
