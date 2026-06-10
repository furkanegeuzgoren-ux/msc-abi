import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://msucuperformance.com"),
  title: {
    default: "M. SUCU PERFORMANCE | Online Personal Trainer & Beslenme Uzmanı",
    template: "%s | M. SUCU PERFORMANCE",
  },
  description:
    "Online personal trainer, beslenme uzmanı ve atletik performans koçu. Tip 1 diyabetli bireyler için özel performans ve beslenme programları. Kişiye özel antrenman planları ile fiziksel dönüşümünü başlat.",
  keywords: [
    "Online Personal Trainer",
    "Online Koçluk",
    "Beslenme Uzmanı",
    "Sporcu Beslenmesi",
    "Yağ Yakımı Programı",
    "Kilo Alma Programı",
    "Fitness Koçluğu",
    "Atletik Performans",
    "Tip 1 Diyabet Sporcu Beslenmesi",
    "Kas Kazanımı Programı",
    "M Sucu Performance",
    "Kişiye Özel Antrenman",
  ],
  authors: [{ name: "M. Sucu Performance" }],
  creator: "M. Sucu Performance",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://msucuperformance.com",
    title: "M. SUCU PERFORMANCE | Online Personal Trainer",
    description:
      "Kişiye özel antrenman ve beslenme programları ile fiziksel dönüşümünü başlat. Tip 1 diyabetli bireyler için uzman performans koçluğu.",
    siteName: "M. SUCU PERFORMANCE",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "M. SUCU PERFORMANCE - Online Personal Trainer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "M. SUCU PERFORMANCE | Online Personal Trainer",
    description:
      "Kişiye özel antrenman ve beslenme programları ile fiziksel dönüşümünü başlat.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "M. SUCU PERFORMANCE",
  description:
    "Online personal trainer, beslenme uzmanı ve atletik performans koçu. Tip 1 diyabetli bireyler için özel performans ve beslenme programları.",
  url: "https://msucuperformance.com",
  sameAs: [
    "https://www.instagram.com/msucuperformance",
    "https://wa.me/905xxxxxxxxx",
  ],
  serviceType: [
    "Online Personal Training",
    "Nutrition Coaching",
    "Athletic Performance Coaching",
    "Type 1 Diabetes Sports Nutrition",
  ],
  areaServed: "Turkey",
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Oswald:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#0A0A0A] text-white font-body antialiased">
        {children}
      </body>
    </html>
  );
}
