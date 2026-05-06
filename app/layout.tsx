import type { Metadata } from "next";
import {
  DM_Sans,
  DM_Serif_Display,
  Fraunces,
  IBM_Plex_Mono,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import { StoryblokProvider } from "@/components/StoryblokProvider";
import "./globals.css";

const dmSerifDisplay = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display-dark",
  display: "swap",
  preload: true,
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body-dark",
  display: "swap",
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-dark",
  display: "swap",
  preload: true,
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display-light",
  display: "swap",
  preload: true,
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body-light",
  display: "swap",
  preload: true,
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono-light",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Maker Lab — Ship real hardware products",
  description:
    "Hands-on engineering program: electronics, CAD, and fabrication. Build 10 real products from smart sensors to an AI robotic arm.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body
        className={`${dmSerifDisplay.variable} ${dmSans.variable} ${jetbrainsMono.variable} ${fraunces.variable} ${plusJakarta.variable} ${ibmPlexMono.variable} min-h-screen`}
      >
        <StoryblokProvider>
          <AppProviders>{children}</AppProviders>
        </StoryblokProvider>
      </body>
    </html>
  );
}
