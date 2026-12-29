import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/article-view";
import { DynamicMarker } from "@/components/dynamic-marker";
import {
  articles,
  firstSearchParam,
  getArticle,
  getLanguage,
} from "@/lib/exetatest";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const query = await searchParams;
  const lang = getLanguage(firstSearchParam(query.lang));
  const article = getArticle(slug);

  if (!article) {
    return {
      title: "Ressource introuvable / Resource not found",
      robots: { index: false, follow: false },
    };
  }

  const content = article[lang];
  return buildMetadata({
    title: `${content.title} | Exetatest`,
    description: content.excerpt,
    path: `/resources/${article.slug}`,
    lang,
    type: "article",
    keywords: [content.title, ...(article.keywords?.[lang] ?? [])].join(", "),
    image: article.image,
    imageAlt: content.title,
  });
}

async function ArticleLanguage({
  slug,
  searchParams,
}: {
  slug: string;
  searchParams: PageProps<"/resources/[slug]">["searchParams"];
}) {
  const article = getArticle(slug);
  if (!article) notFound();
  const query = await searchParams;
  const lang = getLanguage(firstSearchParam(query.lang));
  return <ArticleView article={article} lang={lang} />;
}

export default async function ResourceArticlePage({
  params,
  searchParams,
}: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  if (!getArticle(slug)) notFound();

  return (
    <>
      <DynamicMarker />
      <Suspense fallback={null}>
        <ArticleLanguage slug={slug} searchParams={searchParams} />
      </Suspense>
    </>
  );
}
