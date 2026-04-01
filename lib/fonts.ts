import localFont from "next/font/local";
import { JetBrains_Mono, Manrope, Space_Grotesk } from "next/font/google";

export const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

export const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const dialogFont = localFont({
  src: [
    {
      path: "../app/fonts/centurygothic.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../app/fonts/centurygothic_bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-dialog",
  display: "swap",
});
