import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart-context";
import { CartDrawer } from "@/components/cart-drawer";
import { ChatWidget } from "@/components/chat-widget";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const siteUrl = "https://nicesoaps.co.ke"; // [PLACEHOLDER] production domain

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Nice Soaps | Handmade Soap in Kenya",
  description:
    "Handmade soap and soap-making training in Nairobi, Kenya. Natural ingredients, small batches. Order on WhatsApp; delivery arranged across Kenya.",
  keywords: [
    "handmade soap Kenya",
    "handmade soap Nairobi",
    "soap making training Kenya",
    "soap making classes Nairobi",
    "WhatsApp soap orders Kenya",
    "natural soap Kenya",
    "Nice Soaps handmade soap",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "/",
    siteName: "Nice Soaps",
    title: "Nice Soaps | Handmade Soap in Kenya",
    description:
      "Handmade soap with a natural touch. Natural ingredients, small batches, and training for aspiring makers. Nairobi, Kenya. Order on WhatsApp.",
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: "Nice Soaps — handmade soap with a natural touch",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nice Soaps | Handmade Soap in Kenya",
    description: "Handmade soap with a natural touch. Nairobi, Kenya. Order on WhatsApp.",
    images: ["/images/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-ink font-sans text-body antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-3 focus:text-[14px] focus:font-medium focus:text-ink"
        >
          Skip to content
        </a>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <ChatWidget />
        </CartProvider>
      </body>
    </html>
  );
}
