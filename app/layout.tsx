import type { Metadata } from "next";
import "./globals.css";
import { EVENT_INFO } from "@/data/eventContent";

export const metadata: Metadata = {
  title: `${EVENT_INFO.theme} — ${EVENT_INFO.churchName} Prayer Night`,
  description: `${EVENT_INFO.tagline} — ${EVENT_INFO.date} at ${EVENT_INFO.time}. ${EVENT_INFO.location}.`,
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,400;1,700&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#0a0f2e" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
