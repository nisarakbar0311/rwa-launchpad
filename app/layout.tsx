import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";

import "@fontsource-variable/inter";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/600.css";

export const metadata: Metadata = {
  title: {
    default: "RWA Launchpad",
    template: "%s · RWA Launchpad",
  },
  description:
    "Institutional-grade launchpad for tokenized real-world assets: real estate, sukuk, private credit, and funds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
