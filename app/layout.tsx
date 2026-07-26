import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { ClientEffects } from "@/components/ClientEffects";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kuya Wayne's Sari Sari Store | Filipino Grocery in Regina",
    template: "%s | Kuya Wayne's"
  },
  description: "Filipino groceries, fresh produce, bakery favourites, and community services at 834 Albert Street in Regina, Saskatchewan.",
  keywords: [
    "Filipino store Regina",
    "Asian grocery Regina",
    "balikbayan box Regina",
    "Western Union Regina",
    "Filipino groceries Saskatchewan"
  ],
  openGraph: {
    title: "Kuya Wayne's Sari Sari Store",
    description: "A little taste of home, right here in Regina.",
    type: "website",
    locale: "en_CA",
    images: ["/images/hero-market.png"]
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22><rect width=%2264%22 height=%2264%22 rx=%2214%22 fill=%22%23171f2b%22/><path d=%22M32 51S10 38 10 23c0-8 10-14 22-3 12-11 22-5 22 3 0 15-22 28-22 28Z%22 fill=%22%23d9292d%22/></svg>"
  }
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "GroceryStore",
  name: "Kuya Wayne's Sari Sari Store",
  url: siteUrl,
  telephone: "+1-306-352-3351",
  email: "kuyawaynestore@yahoo.com",
  priceRange: "$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "834 Albert Street",
    addressLocality: "Regina",
    addressRegion: "SK",
    postalCode: "S4R 2P5",
    addressCountry: "CA"
  },
  sameAs: ["https://www.facebook.com/kuyawayne"]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
        <CartProvider>
          <ClientEffects />
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
