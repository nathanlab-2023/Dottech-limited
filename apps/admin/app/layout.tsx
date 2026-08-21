import type { ReactNode } from "react";
import "./globals.css";
import { AdminShell } from "../components/admin-shell";

export const metadata = {
  title: "Dot Tech Admin",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body><AdminShell>{children}</AdminShell></body>
    </html>
  );
}
