import type { Metadata, Viewport } from "next";
import { Caveat, DM_Sans, Fraunces } from "next/font/google";
import { PlayerProvider } from "@/components/player/player-provider";
import { mediaUrl } from "@/lib/media";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const hand = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "Highway Radio · Old Hindi Songs for the Long Road",
  description:
    "Three truck windows, one endless road. Handpicked retro Hindi songs playing on loop from the dashboard radio.",
  applicationName: "Highway Radio",
  keywords: [
    "retro hindi songs",
    "highway radio",
    "truck songs",
    "old bollywood",
    "long drive",
    "road trip",
  ],
  openGraph: {
    title: "Highway Radio · Old Hindi Songs for the Long Road",
    description:
      "Three truck windows, one endless road. Handpicked retro Hindi songs playing on loop.",
    images: [mediaUrl("/truck/evening.jpg")],
    type: "website",
    siteName: "Highway Radio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Highway Radio · Old Hindi Songs for the Long Road",
    description:
      "Three truck windows, one endless road. Handpicked retro Hindi songs playing on loop.",
    images: [mediaUrl("/truck/evening.jpg")],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0806",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${hand.variable} h-full`}
    >
      <body className="h-full overflow-hidden bg-[#0b0806] font-sans text-[#f3e6d2] antialiased">
        <PlayerProvider>{children}</PlayerProvider>
      </body>
    </html>
  );
}
