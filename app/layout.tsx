import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Alex Benson – Electrical Engineer",
  description:
    "Chicago-based electrical engineer focused on embedded systems, controls and RF. Colorado State University M.S. expected May 2027. Open to relocation worldwide.",
  metadataBase: new URL("https://www.benson.engineer"),
  openGraph: {
    title: "Alex Benson – Electrical Engineer",
    description:
      "Chicago-based electrical engineer focused on embedded systems, controls and RF. Colorado State University M.S. expected May 2027. Open to relocation worldwide.",
    type: "website",
    url: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased relative min-h-screen">
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          src="/theme-init.js"
        />
        <Header />
        <div className="relative z-10">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
