import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/shell";
import { platformConfig } from "@/config/platform";

export const metadata: Metadata = {
  title: `${platformConfig.brandName} | Local Help Marketplace`,
  description: "Premium modern local-services marketplace web app shell"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
