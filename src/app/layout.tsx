import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { invite } from "@/config/invite";
import { getThemeCssVars, THEME_PRESETS } from "@/config/themes";
import "./globals.css";

const greatVibes = localFont({
  src: "../fonts/GreatVibes-latin-normal-400.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-great-vibes",
  display: "swap",
});

const cormorant = localFont({
  src: [
    {
      path: "../fonts/CormorantGaramond-latin-normal-300-700.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "../fonts/CormorantGaramond-latin-italic-300-700.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const amiri = localFont({
  src: [
    {
      path: "../fonts/Amiri-arabic-normal-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/Amiri-latin-normal-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/Amiri-arabic-normal-700.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/Amiri-latin-normal-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-amiri",
  display: "swap",
});

const notoUrdu = localFont({
  src: "../fonts/NotoNastaliqUrdu-arabic-normal-400-700.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-noto-urdu",
  display: "swap",
});

const activeTheme = THEME_PRESETS[invite.theme.preset] ?? THEME_PRESETS["ivory-gold"];

export const metadata: Metadata = {
  metadataBase: new URL(
    invite.meta.siteUrl ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://rafay-hira-nikkah.vercel.app"
  ),
  title: invite.meta.title,
  description: invite.meta.description,
  openGraph: {
    title: invite.meta.title,
    description: invite.meta.description,
    type: "website",
    images: [
      {
        url: invite.meta.ogImage,
        width: 1200,
        height: 630,
        alt: invite.meta.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: invite.meta.title,
    description: invite.meta.description,
    images: [invite.meta.ogImage],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: activeTheme.themeColor,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cssVars = getThemeCssVars(invite.theme.preset) as React.CSSProperties;

  return (
    <html
      lang="en"
      style={cssVars}
      className={`${greatVibes.variable} ${cormorant.variable} ${amiri.variable} ${notoUrdu.variable} antialiased`}
    >
      <body className="min-h-[100dvh]">{children}</body>
    </html>
  );
}
