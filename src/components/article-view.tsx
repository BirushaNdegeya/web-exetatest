import Image from "next/image";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ArticleFooter } from "@/components/site-footer";
import { Downloads } from "@/components/downloads";
import { HtmlLang } from "@/components/html-lang";
import { JsonLd } from "@/components/json-ld";
import { NextMuiLink } from "@/components/mui-next";
import { SiteHeader } from "@/components/site-header";
import { categories, copy, withSearch, type Article, type Language } from "@/lib/exetatest";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import type { Article as ArticleSchema, BreadcrumbList, WithContext } from "schema-dts";

export function ArticleView({ article, lang }: { article: Article; lang: Language }) {
  const t = copy[lang];
  const content = article[lang];
  const categoryLabel = categories.find((category) => category.id === article.category)?.[lang];
  const url = `${SITE_URL}${withSearch(`/resources/${article.slug}`, { lang: lang === "en" ? "en" : undefined })}`;

  const articleJsonLd: WithContext<ArticleSchema> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: content.title,
    description: content.excerpt,
    image: `${SITE_URL}${article.image}`,
    inLanguage: lang === "en" ? "en" : "fr",
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: url,
  };

  const breadcrumbJsonLd: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.nav[0], item: SITE_URL },
      { "@type": "ListItem", position: 2, name: t.nav[2], item: `${SITE_URL}/#resources` },
      { "@type": "ListItem", position: 3, name: content.title, item: url },
    ],
  };

  return (
    <>
      <HtmlLang lang={lang} />
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <SiteHeader lang={lang} variant="article" />
      <Container component="main" sx={{ maxWidth: 760, py: { xs: 3.5, md: 5.5 } }}>
        <NextMuiLink
          href={withSearch("/", { lang, category: article.category, hash: "resources" })}
          sx={{ display: "inline-flex", alignItems: "center", gap: 1, color: "primary.main", mb: { xs: 4, md: 5.5 } }}
        >
          <ArrowBackIcon sx={{ fontSize: 17 }} />
          {t.back}
        </NextMuiLink>
        <Box component="article">
          <Typography sx={{ color: "primary.main", fontSize: 11, fontWeight: 900, letterSpacing: 1.65 }}>
            {t.study} · {categoryLabel}
          </Typography>
          <Typography component="h1" sx={{ fontSize: { xs: 34, md: 46 }, mt: 2, mb: 2, lineHeight: 1.2 }}>
            {content.title}
          </Typography>
          <Typography sx={{ fontSize: { xs: 16, md: 19 }, lineHeight: 1.7, color: "text.secondary" }}>{content.excerpt}</Typography>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center", mt: 2, color: "text.secondary" }}>
            <AccessTimeIcon sx={{ fontSize: 15 }} />
            <Typography sx={{ fontSize: 13 }}>
              {article.minutes} {t.minutes}
            </Typography>
          </Stack>
          <Box sx={{ mt: 3.5, borderRadius: 2, overflow: "hidden" }}>
            <Image
              src={article.image}
              alt={content.title}
              width={720}
              height={340}
              priority
              style={{ width: "100%", height: "auto", maxHeight: 340, objectFit: "cover" }}
            />
          </Box>
          {content.sections.map(([heading, text]) => (
            <Box component="section" key={heading} sx={{ mt: 4.5 }}>
              <Typography component="h2" sx={{ fontSize: { xs: 24, md: 27 } }}>
                {heading}
              </Typography>
              <Typography sx={{ lineHeight: 1.9, mt: 2, fontSize: { xs: 14, md: 16 }, color: "text.secondary" }}>{text}</Typography>
            </Box>
          ))}
        </Box>
        <Box component="aside" sx={{ mt: 5.5, bgcolor: "secondary.main", p: { xs: 2.5, md: 3.5 }, borderRadius: 2 }}>
          <Typography component="h2" sx={{ fontSize: 25 }}>
            {t.articleCta}
          </Typography>
          <Typography sx={{ mt: 1.25, color: "text.secondary" }}>{t.articleCtaText}</Typography>
          <Downloads lang={lang} />
        </Box>
      </Container>
      <ArticleFooter lang={lang} />
    </>
  );
}
