import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Roboto_Mono } from "next/font/google";
import Script from "next/script";
import { Providers } from "./providers";
import { AddressNotice } from "@/components/layout/AddressNotice";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { buildSchemaGraph, seoConfig } from "@/lib/seo";
import "@/styles/globals.css";

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-roboto-mono",
});

const schemaGraph = buildSchemaGraph();
const shouldLoadAnalytics = process.env.NODE_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL(seoConfig.siteUrl),
  title: {
    default: seoConfig.siteTitle,
    template: seoConfig.titleTemplate,
  },
  description: seoConfig.siteDescription,
  keywords: [...seoConfig.defaultKeywords],
  applicationName: seoConfig.siteName,
  authors: [{ name: "pzzaworks", url: "https://pzza.works" }],
  creator: "pzzaworks",
  publisher: "pzzaworks",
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
  // iOS ignores SVG touch icons, so the apple icon is a 180x180 PNG, served
  // at the root path iOS also probes on its own.
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: seoConfig.siteUrl,
    siteName: seoConfig.siteName,
    title: seoConfig.siteTitle,
    description: seoConfig.siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: seoConfig.siteTitle,
    description: seoConfig.siteDescription,
    creator: "@pzzaworks",
  },
};

// No request data (headers/cookies) is read here, so every page stays
// statically rendered and cacheable; wallet state is restored on the client.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/*
          Resolve DNS for the Sepolia RPC origin early. The connection itself is
          only opened after the user interacts with the wallet, so dns-prefetch
          (cheaper than preconnect) shaves latency off the first on-chain read
          without holding an unused socket on pages that stay read-only.
        */}
        <link rel="dns-prefetch" href="https://ethereum-sepolia-rpc.publicnode.com" />
      </head>
      <body
        className={`${GeistSans.variable} ${robotoMono.variable} font-sans antialiased bg-titan-cream`}
      >
        {/*
          Emit the root JSON-LD graph as a direct child of <body> (a Server
          Component boundary) rather than inside <Providers>, a client
          component, so the script lands in the static HTML as-is.
        */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
        />
        <Providers>
          {shouldLoadAnalytics ? (
            <Script
              src="/api/rybbit/script.js"
              data-site-id="site-titan"
              strategy="beforeInteractive"
            />
          ) : null}
          <div className="relative min-h-screen flex flex-col">
            <AddressNotice />
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
