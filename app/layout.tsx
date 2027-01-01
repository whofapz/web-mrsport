import type { Metadata } from "next";
import { DM_Sans, Oswald } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import { site } from "@/config/site";
import { getContent, contentText } from "@/lib/content";
import { waLink } from "@/lib/wa";

const oswald = Oswald({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-display", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const description =
  "Jersey custom di Jogja untuk tim yang serius. Desain bebas, printing sublimasi tajam, jadi 10 hari.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "MR Sport Apparel — Custom Jersey Jogja, 10 Hari Jadi",
    template: "%s | MR Sport Apparel",
  },
  description,
  keywords: [
    "custom jersey jogja",
    "konveksi jersey jogja",
    "jersey printing jogja",
    "sewa jersey jogja",
    "konveksi bantul",
    "jersey custom murah jogja",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "MR Sport Apparel",
    title: "MR Sport Apparel — Custom Jersey Jogja, 10 Hari Jadi",
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const c = await getContent();
  const wa = waLink(c, "Halo MR Sport, saya ingin konsultasi jersey custom.");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "MR Sport Apparel",
    description,
    url: site.url,
    telephone: `+${contentText(c, "site.whatsapp")}`,
    image: `${site.url}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Segoroyoso",
      addressLocality: "Bantul",
      addressRegion: "Daerah Istimewa Yogyakarta",
      postalCode: "55791",
      addressCountry: "ID",
    },
    sameAs: [contentText(c, "site.instagram"), contentText(c, "site.threads")],
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:00", closes: "20:00" },
    ],
    areaServed: ["Yogyakarta", "Bantul", "Indonesia"],
    priceRange: "Rp",
  };

  return (
    <html lang="id" className={`${oswald.variable} ${dmSans.variable}`}>
      <body>
        <SiteHeader logo={contentText(c, "image.logo")} wa={wa} />
        {children}
        <SiteFooter logo={contentText(c, "image.logo")} instagram={contentText(c, "site.instagram")} wa={wa} />
        <WhatsAppFab wa={wa} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
