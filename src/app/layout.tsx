import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { clinicConfig } from "@/config/clinic";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: clinicConfig.seo.title,
  description: clinicConfig.seo.description,
  keywords: clinicConfig.seo.keywords,
  openGraph: {
    title: clinicConfig.seo.openGraph.title,
    description: clinicConfig.seo.openGraph.description,
    url: clinicConfig.seo.siteUrl,
    siteName: clinicConfig.brand.name,
    locale: clinicConfig.seo.locale,
    type: "website",
    images: [
      {
        url: clinicConfig.seo.openGraph.image,
        width: 1200,
        height: 630,
        alt: clinicConfig.brand.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: clinicConfig.seo.openGraph.title,
    description: clinicConfig.seo.openGraph.description,
    images: [clinicConfig.seo.openGraph.image],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const { theme, brand, seo, contact, location } = clinicConfig;

  const themeStyle = {
    "--clinic-primary": theme.primary,
    "--clinic-primary-hover": theme.primaryHover,
    "--clinic-primary-soft": theme.primarySoft,
    "--clinic-accent": theme.accent,
    "--clinic-accent-hover": theme.accentHover,
    "--clinic-star": theme.star,
    "--clinic-bg": theme.bg,
    "--clinic-surface": theme.surface,
    "--clinic-text": theme.text,
    "--clinic-muted": theme.muted,
    "--clinic-border": theme.border,
  } as CSSProperties;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": seo.structuredData.schemaType,
    name: brand.name,
    description: seo.description,
    url: seo.siteUrl,
    telephone: contact.phoneDisplay,
    priceRange: seo.structuredData.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: location.address.street,
      addressLocality: location.address.city,
      addressRegion: location.address.state,
      postalCode: location.address.zipCode,
      addressCountry: "BR",
    },
  };

  return (
    <html
      lang="pt-BR"
      style={themeStyle}
      className={`${plusJakarta.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-clinic-bg text-clinic-text">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
