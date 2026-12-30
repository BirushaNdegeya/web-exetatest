import type { Metadata } from "next";
import { seoCopy, type Language } from "@/lib/exetatest";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
  lang: Language;
  keywords?: string;
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
};

export function languagePath(path: string, lang: Language) {
  if (lang === "en") {
    return path.includes("?") ? `${path}&lang=en` : `${path}?lang=en`;
  }
  return path;
}

export function buildMetadata({
  title,
  description,
  path,
  lang,
  keywords,
  type = "website",
  image = "/images/sciences.webp",
  imageAlt,
}: BuildMetadataInput): Metadata {
  const canonical = `${SITE_URL}${languagePath(path, lang)}`;
  const ogImage = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    title,
    description,
    keywords,
    authors: [{ name: SITE_NAME }],
    alternates: {
      canonical,
      languages: {
        fr: `${SITE_URL}${path}`,
        en: `${SITE_URL}${languagePath(path, "en")}`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: lang === "en" ? "en_US" : "fr_CD",
      type,
      images: [
        { url: ogImage, width: 720, height: 720, alt: imageAlt ?? title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function homeMetadata(lang: Language): Metadata {
  const seo = seoCopy[lang];
  return buildMetadata({
    title: seo.title,
    description: seo.description,
    path: "/",
    lang,
    keywords: seo.keywords,
  });
}
