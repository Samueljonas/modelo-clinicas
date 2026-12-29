"use client";

import { useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import type { ClinicConfig } from "@/config/clinic";
import { buildWhatsAppUrl } from "@/config/clinic";
import { ClinicIcon } from "@/lib/icons";

interface NavbarProps {
  config: ClinicConfig;
}

export function Navbar({ config }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { brand, navigation, contact } = config;

  const ctaUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    navigation.cta.whatsappMessage ?? contact.defaultWhatsappMessage
  );

  return (
    <header className="sticky top-0 z-50 border-b border-clinic-border bg-clinic-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        <a
          href={`#${config.hero.id}`}
          className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinic-primary focus-visible:ring-offset-2"
        >
          {brand.logo.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={brand.logo.src}
              alt={brand.logo.alt}
              className="h-9 w-auto object-contain"
            />
          ) : (
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-clinic-primary-soft text-clinic-primary transition-colors group-hover:bg-clinic-primary group-hover:text-white">
              <ClinicIcon name={brand.logo.icon} className="h-5 w-5" />
            </span>
          )}
          <span className="flex flex-col">
            <span className="font-heading text-base font-bold leading-tight tracking-tight text-clinic-text sm:text-lg">
              {brand.name}
            </span>
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 lg:flex"
        >
          {navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-clinic-muted transition-colors hover:bg-clinic-primary-soft hover:text-clinic-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinic-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-clinic-primary px-5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-clinic-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinic-primary focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{navigation.cta.label}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={navigation.mobileMenuAriaLabel}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-clinic-border bg-clinic-surface text-clinic-text transition-colors hover:bg-clinic-primary-soft hover:text-clinic-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clinic-primary lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-clinic-border bg-clinic-surface px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <nav aria-label="Menu mobile" className="flex flex-col gap-1">
            {navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium text-clinic-text transition-colors hover:bg-clinic-primary-soft hover:text-clinic-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-clinic-border pt-4">
            <a
              href={`tel:${contact.whatsappNumber}`}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-clinic-border bg-clinic-bg px-4 text-sm font-medium text-clinic-text"
            >
              <Phone className="h-4 w-4 text-clinic-primary" aria-hidden="true" />
              <span>{contact.phoneDisplay}</span>
            </a>
            <a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-clinic-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-clinic-primary-hover"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{navigation.cta.label}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
