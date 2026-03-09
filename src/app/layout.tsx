import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/shared/WhatsAppFloat";
import { CartProvider } from "@/context/CartContext";
import CartSlidePanel from "@/components/cart/CartSlidePanel";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Organika's Food — 100% Natural Food Powders",
    template: "%s | Organika's Food",
  },
  description:
    "Premium natural food powders — Beetroot, Carrot, Coriander & Curry Leaves. 100% vegan, preservative-free, FSSAI approved. Serving Sangli, Kolhapur & Pune.",
  keywords: [
    "natural food powder",
    "beetroot powder",
    "carrot powder",
    "curry leaves powder",
    "coriander powder",
    "organic food",
    "preservative free",
    "FSSAI approved",
    "Maharashtra",
    "Sangli",
    "Kolhapur",
    "Pune",
  ],
  authors: [{ name: "Organika's Food" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Organika's Food",
    title: "Organika's Food — 100% Natural Food Powders",
    description:
      "Premium natural food powders. 100% vegan, preservative-free, FSSAI approved.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts — DM Sans (body) + DM Serif Display (headings) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=DM+Serif+Display&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-warm-cream text-rich-black antialiased">
        <CartProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <WhatsAppFloat />
          <CartSlidePanel />
        </CartProvider>
      </body>
    </html>
  );
}
