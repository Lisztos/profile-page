import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { CommandPalette } from "./components/CommandPalette";
import { SiteNav } from "./components/SiteNav";
import { InkCursor } from "./components/InkCursor";
import { CalEmbed } from "./components/CalEmbed";
import { mono, serif } from "./fonts";
import { jsonLd } from "@/lib/jsonld";
import { site } from "@/lib/site";
import "./globals.css";

const portraitImage = {
  url: site.portrait.src,
  width: site.portrait.width,
  height: site.portrait.height,
  alt: site.portrait.alt,
  type: "image/jpeg",
};

const twitterImage = {
  url: site.twitterImage.src,
  width: site.twitterImage.width,
  height: site.twitterImage.height,
  alt: site.twitterImage.alt,
  type: "image/jpeg",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: {
    type: "profile",
    title: site.title,
    description: site.description,
    url: site.url,
    images: [portraitImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [twitterImage],
  },
  verification: {
    other: {
      "msvalidate.01": "57F8E110799D7B520304C678CB87F9B1",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${serif.variable} ${mono.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://app.cal.eu" />
        <link rel="dns-prefetch" href="https://app.cal.eu" />
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');requestAnimationFrame(function(){document.documentElement.classList.add('ready')});`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }}
        />
        <InkCursor />
        <CalEmbed />
        <CommandPalette />
        <SiteNav />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
