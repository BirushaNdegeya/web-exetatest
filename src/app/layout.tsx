import type { Metadata } from "next";
import Providers from "@/components/providers";
import "./globals.css";
import { seoCopy } from "@/lib/exetatest";
import { roboto } from "@/lib/fonts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: seoCopy.fr.defaultTitle,
  description: seoCopy.fr.defaultDescription,
  authors: [{ name: SITE_NAME }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: seoCopy.fr.defaultTitle,
    description: seoCopy.fr.defaultDescription,
    type: "website",
    locale: "fr_CD",
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={roboto.variable}>
      <body className={roboto.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
