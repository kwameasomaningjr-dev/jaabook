import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "@/app/globals.css";
import { CartProvider } from "@/components/CartContext";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { BackToTop } from "@/components/motion/BackToTop";
import { ScrollToTopOnRoute } from "@/components/motion/ScrollToTopOnRoute";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: {
    default: "JAABOOK | Inspiring Books by Jeremiah A.A.",
    template: "%s | JAABOOK",
  },
  description:
    "Discover inspiring books by Jeremiah A.A. Physical and digital copies available. Order via WhatsApp.",
  keywords: [
    "JAABOOK",
    "books",
    "inspiring books",
    "Jeremiah A.A.",
    "Ghana books",
    "physical books",
    "digital books",
    "ebooks",
  ],
  authors: [{ name: "Jeremiah A.A." }],
  creator: "Jeremiah A.A.",
  publisher: "JAABOOK",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://jaabook.com"),
  openGraph: {
    type: "website",
    locale: "en_GH",
    url: "https://jaabook.com",
    siteName: "JAABOOK",
    title: "JAABOOK | Inspiring Books by Jeremiah A.A.",
    description:
      "Discover inspiring books by Jeremiah A.A. Physical and digital copies available. Order via WhatsApp.",
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "JAABOOK - Inspiring Books by Jeremiah A.A.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JAABOOK | Inspiring Books by Jeremiah A.A.",
    description:
      "Discover inspiring books by Jeremiah A.A. Physical and digital copies available. Order via WhatsApp.",
    images: ["/images/og-default.jpg"],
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
};

export const viewport = {
  themeColor: "#1D4634",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GH" className={`${inter.variable} ${playfair.variable} h-full`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-ink font-sans antialiased">
        <CartProvider>
          <ScrollToTopOnRoute />
          {children}
          <CustomCursor />
          <BackToTop />
        </CartProvider>
      </body>
    </html>
  );
}
