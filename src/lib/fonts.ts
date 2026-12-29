import { Google_Sans, Roboto } from "next/font/google";

export const googleSans = Google_Sans({
  weight: ["400", "500", "700"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-google-sans",
  fallback: ["Roboto", "Inter", "Helvetica", "Arial", "sans-serif"],
  adjustFontFallback: false,
});

export const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});
