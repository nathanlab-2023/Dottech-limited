import type { ReactNode } from "react";
import "./globals.css";
import { AdminShellV2 } from "../components/admin-shell-v2";

export const metadata = {
  title: "Dot Tech Admin",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body><AdminShellV2>{children}</AdminShellV2></body>
    </html>
  );
}
