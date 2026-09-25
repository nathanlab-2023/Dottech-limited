import "./globals.css";
import type { ReactNode } from "react";

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
};

export const metadata = {
  metadataBase: new URL("https://dottechlimited.com"),
  title: {
    default: "Dot Tech",
    template: "%s",
  },
  description:
    "Dot Tech is a Kenyan technology partner delivering resilient infrastructure, cybersecurity, AI, data, software, and smart workplace solutions for modern organizations.",
  keywords: [
    "Dot Tech",
    "technology solutions Kenya",
    "cybersecurity Kenya",
    "AI solutions Kenya",
    "digital transformation Kenya",
    "smart workplace design",
    "IT infrastructure Kenya",
    "software solutions Kenya",
    "interior design technology",
    "business technology partner",
  ],
  applicationName: "Dot Tech",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Dot Tech | Infrastructure, Cybersecurity, AI & Smart Workplace Solutions",
    description:
      "One Partner. Complete Solutions. We build resilient organizations through smart technology, secure operations and confident digital growth.",
    url: "https://dottechlimited.com",
    siteName: "Dot Tech",
    locale: "en_KE",
    type: "website",
    images: [
      {
        url: "/brand/dot-tech-logo-light.jpg",
        width: 1200,
        height: 630,
        alt: "Dot Tech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dot Tech",
    description:
      "One Partner. Complete Solutions. We build resilient organizations through smart technology, secure operations and confident digital growth.",
    images: ["/brand/dot-tech-logo-light.jpg"],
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
  icons: {
    icon: "/brand/dottech-favicon.png",
    shortcut: "/brand/dottech-favicon.png",
    apple: "/brand/dottech-favicon.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
