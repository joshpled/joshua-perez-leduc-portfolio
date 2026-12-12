import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = { themeColor: "#141C36" };

export const metadata: Metadata = {
  metadataBase: new URL("https://allpurposeapps.com"),
  title: "All-Purpose Apps | Digital Solutions for Hospitality",
  description: "Founder-led digital studio for NYC hospitality: websites, digital menus, marketing and custom workflow automation.",
  manifest: "/brand/site.webmanifest",
  icons: {
    icon: [
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/favicon.ico" },
    ],
    shortcut: "/brand/favicon.ico",
    apple: "/brand/apple-touch-icon.png",
  },
  openGraph: {
    title: "All-Purpose Apps | Digital Solutions for Hospitality",
    description: "Your ideas. Made from scratch. Websites, digital menus, marketing and custom software for hospitality.",
    url: "https://allpurposeapps.com",
    siteName: "All-Purpose Apps",
    type: "website",
    images: [
      {
        url: "/brand/share-card-1200x630.png",
        width: 1200,
        height: 630,
        alt: "All-Purpose Apps — your ideas, made from scratch.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "All-Purpose Apps | Digital Solutions for Hospitality",
    description: "Your ideas. Made from scratch.",
    images: ["/brand/share-card-1200x630.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
