import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Dot Tech",
  description: "One Partner. Complete Solutions.",
  icons: {
    icon: "/brand/dot-tech-logo.svg",
    shortcut: "/brand/dot-tech-mark.svg",
    apple: "/brand/dot-tech-mark.svg",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
