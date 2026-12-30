import Image from "next/image";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppShell } from "@/components/app-shell";
import { Downloads } from "@/components/downloads";
import { HtmlLang } from "@/components/html-lang";
import { JsonLd } from "@/components/json-ld";
import { MaterialSymbol } from "@/components/material-symbol";
import { NextMuiLink } from "@/components/mui-next";
import {
  categories,
  copy,
  withSearch,
  type Article,
  type Language,
} from "@/lib/exetatest";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import type {
  Article as ArticleSchema,
  BreadcrumbList,
  WithContext,
} from "schema-dts";

export function ArticleView({
  article,
  lang,
}: {
  article: Article;
  lang: Language;
}) {
  const t = copy[lang];
  const content = article[lang];
  const categoryLabel = categories.find(
    (category) => category.id === article.category,
  )?.[lang];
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
      {
        "@type": "ListItem",
        position: 2,
        name: t.nav[3],
        item: `${SITE_URL}/#resources`,
      },
      { "@type": "ListItem", position: 3, name: content.title, item: url },
    ],
  };

  return (
    <>
      <HtmlLang lang={lang} />
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <AppShell lang={lang} variant="article">
        <Box sx={{ maxWidth: 760, mx: "auto" }}>
          <NextMuiLink
            href={withSearch("/", {
              lang,
              category: article.category,
              hash: "resources",
            })}
            sx={{ display: "inline-flex", alignItems: "center", gap: 1, mb: 3 }}
          >
            <MaterialSymbol name="arrow_back" size={20} />
            <Typography variant="labelLarge">{t.back}</Typography>
          </NextMuiLink>
          <Box component="article">
            <Chip label={`${t.study} · ${categoryLabel}`} />
            <Typography
              component="h1"
              variant="headlineLarge"
              sx={{ mt: 2, mb: 2 }}
            >
              {content.title}
            </Typography>
            <Typography
              variant="bodyLarge"
              sx={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
              {content.excerpt}
            </Typography>
            <Stack
              direction="row"
              spacing={1}
              sx={{
                alignItems: "center",
                mt: 2,
                color: "var(--md-sys-color-on-surface-variant)",
              }}
            >
              <MaterialSymbol name="schedule" size={18} />
              <Typography variant="bodyMedium">
                {article.minutes} {t.minutes}
              </Typography>
            </Stack>
            <Box
              sx={{
                mt: 3,
                borderRadius: "var(--md-sys-shape-xl)",
                overflow: "hidden",
                border: "1px solid var(--md-sys-color-outline-variant)",
              }}
            >
              <Image
                src={article.image}
                alt={content.title}
                width={720}
                height={340}
                priority
                style={{
                  width: "100%",
                  height: "auto",
                  maxHeight: 340,
                  objectFit: "cover",
                }}
              />
            </Box>
            {content.sections.map(([heading, text]) => (
              <Box component="section" key={heading} sx={{ mt: 4 }}>
                <Typography component="h2" variant="headlineSmall">
                  {heading}
                </Typography>
                <Typography
                  variant="bodyLarge"
                  sx={{
                    mt: 1.5,
                    color: "var(--md-sys-color-on-surface-variant)",
                  }}
                >
                  {text}
                </Typography>
              </Box>
            ))}
          </Box>
          <Box
            component="aside"
            sx={{
              mt: 5,
              bgcolor: "var(--md-sys-color-surface-container)",
              p: { xs: 2.5, md: 3.5 },
              borderRadius: "var(--md-sys-shape-xl)",
            }}
          >
            <Typography component="h2" variant="headlineSmall">
              {t.articleCta}
            </Typography>
            <Typography
              variant="bodyLarge"
              sx={{ mt: 1, color: "var(--md-sys-color-on-surface-variant)" }}
            >
              {t.articleCtaText}
            </Typography>
            <Downloads lang={lang} />
          </Box>
        </Box>
      </AppShell>
    </>
  );
}
