import type { Metadata, Viewport } from "next";

import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

import { bodyFont, dialogFont, displayFont, monoFont } from "@/lib/fonts";
import { siteConfig } from "@/data/site";
import { ThemeProvider } from "@/components/theme-provider";
import { SeoStructuredData } from "@/components/seo-structured-data";
import { VisitorTracker } from "@/components/visitor-tracker";

import "./globals.css";

config.autoAddCss = false;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.shortName,
  keywords: [
    "JzProxy",
    "JzProxy Lua Script",
    "JzScript",
    "Proxy CreativePS",
    "CreativePS Proxy",
    "Bothax Android Growtopia",
    "Bothax PC Growtopia",
    "Script Proxy Growtopia",
    "Growtopia Lua Script",
    "Auto surg creativeps",
    "Casino roulette bot growtopia",
    "Bothax lua script",
    "Growtopia private server proxy",
  ],
  authors: [{ name: "JzuvGTI" }, { name: "JzProject" }],
  creator: "JzuvGTI",
  publisher: "JzProject",
  alternates: {
    canonical: "/",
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
    icon: "/JzScript_Logo.png",
    shortcut: "/JzScript_Logo.png",
    apple: "/JzScript_Logo.png",
  },
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: "website",
    url: siteConfig.siteUrl,
    siteName: siteConfig.shortName,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060b10",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} ${dialogFont.variable}`}
    >
      <head>
        <SeoStructuredData />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <VisitorTracker />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
