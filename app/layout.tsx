import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Envi للحلول البرمجية — أعمال أكبر. تعقيد أقل.",
  description: "حلول Envi البرمجية للتعليم والتجارة الإلكترونية وإدارة الأعمال والزراعة الذكية، وخدمات تصميم وتطوير المواقع.",
  metadataBase: new URL("https://envi.ly"),
  alternates: { canonical: "/" },
  openGraph: { title: "Envi — أعمال أكبر. تعقيد أقل.", description: "حلول برمجية متكاملة تساعد أعمالك على التقدم.", locale: "ar_LY", type: "website", images: ["/assets/hero.png"] },
  icons: {
    icon: "/assets/envi-logo-transparent.png",
    shortcut: "/assets/envi-logo-transparent.png",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Envi للحلول البرمجية",
  alternateName: "Envi Software Solutions",
  url: "https://envi.ly",
  logo: "https://envi.ly/assets/envi-logo-transparent.png",
  email: "info@envi.ly",
  telephone: "+218915897498",
  address: { "@type": "PostalAddress", addressLocality: "Tripoli", addressCountry: "LY" },
  areaServed: "LY",
  sameAs: [
    "https://www.facebook.com/share/1ARUv6Qwvt/",
    "https://www.instagram.com/envi.software",
    "https://www.tiktok.com/@envi2026_",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
