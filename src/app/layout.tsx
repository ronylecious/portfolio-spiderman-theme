import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Header";
import ReactLenis from "lenis/react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Karanpreet Singh | UI/UX Designer",
    template: "%s | Karanpreet Singh",
  },

  description:
    "Karanpreet Singh is a UI/UX Designer crafting modern, user-centric digital experiences, responsive websites, and conversion-focused landing pages.",

  keywords: [
    "Karanpreet Singh",
    "UI/UX Designer",
    "Web Designer",
    "Graphic Designer",
    "Figma Designer",
    "Portfolio Website",
    "Designer India",
    "Branding Designer",
  ],

  authors: [{ name: "Karanpreet Singh" }],
  creator: "Karanpreet Singh",

  metadataBase: new URL("https://karanpreet.vercel.app"),

  verification: {
    google: "Mpd8i5F1Tz9-UB5I9M7meGz3-hjoFiAxQoXVoMye5BU",
  },

  openGraph: {
    title: "Karanpreet Singh | UI/UX Designer",
    description:
      "Explore projects, skills, and experience of Karanpreet Singh - UI/UX Designer.",
    url: "https://karanpreet.vercel.app",
    siteName: "Karanpreet Portfolio",
    images: [
      {
        url: "/man/karanImg.png",
        width: 1200,
        height: 630,
        alt: "Karanpreet Singh Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Karanpreet Singh | UI/UX Designer",
    description:
      "Check out my design projects, skills, and creative journey.",
    images: ["/man/karanImg.png"],
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/man/karanImg.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        <Navbar />
        <ReactLenis
          root
          options={{
            lerp: 0.1,
            duration: 1.4,
            orientation: "vertical",
            smoothWheel: true,
          }}
        >
          {children}
        </ReactLenis>
      </body>
    </html>
  );
}
