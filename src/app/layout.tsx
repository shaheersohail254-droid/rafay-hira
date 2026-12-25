import type { Metadata, Viewport } from "next";
import {
  Great_Vibes,
  Cormorant_Garamond,
  Amiri,
  Noto_Nastaliq_Urdu,
} from "next/font/google";
import { invite } from "@/config/invite";
import { getThemeCssVars, THEME_PRESETS } from "@/config/themes";
import "./globals.css";

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const amiri = Amiri({
  weight: ["400", "700"],
  subsets: ["arabic", "latin"],
  variable: "--font-amiri",
  display: "swap",
});

const notoUrdu = Noto_Nastaliq_Urdu({
  weight: ["400", "600"],
  subsets: ["arabic"],
  variable: "--font-urdu",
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
