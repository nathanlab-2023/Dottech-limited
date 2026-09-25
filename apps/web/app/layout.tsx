import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Dot Tech",
  description: "One Partner. Complete Solutions.",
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
