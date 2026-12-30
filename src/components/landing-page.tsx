import { Suspense } from "react";
import Image from "next/image";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppShell } from "@/components/app-shell";
import { Downloads } from "@/components/downloads";
import { FaqSection } from "@/components/faq-section";
import { HtmlLang } from "@/components/html-lang";
import { JsonLd } from "@/components/json-ld";
import { MaterialSymbol } from "@/components/material-symbol";
import { NextMuiLink } from "@/components/mui-next";
import { PhonePreview } from "@/components/phone-preview";
import { ResourceFilters } from "@/components/resource-filters";
import {
  categories,
  copy,
  filterArticles,
  playUrl,
  seoCopy,
  withSearch,
  type Article,
  type Language,
} from "@/lib/exetatest";
import { faqJsonLdEntities } from "@/lib/faq";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import type {
  FAQPage,
  MobileApplication,
  WebSite,
  WithContext,
} from "schema-dts";

const featureIcons = ["quiz", "menu_book", "trending_up", "wifi_off"];
const statValues = ["500+", "7+", "4", "100%"];

function ArticleCard({
  article,
  lang,
  read,
  minutes,
}: {
  article: Article;
  lang: Language;
  read: string;
  minutes: string;
}) {
  const href = withSearch(`/resources/${article.slug}`, { lang });
  const categoryLabel =
    article.format?.[lang] ??
    categories.find((item) => item.id === article.category)?.[lang];

  return (
    <Card
      component="article"
      sx={{
        height: "100%",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        bgcolor: "var(--md-sys-color-surface-container-low)",
      }}
    >
      <NextMuiLink
        href={href}
        aria-label={article[lang].title}
        sx={{ display: "block", height: 168 }}
      >
        <Image
          src={article.image}
          alt={article[lang].title}
          width={720}
          height={720}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </NextMuiLink>
      <CardContent
        sx={{ display: "flex", flexDirection: "column", flex: 1, p: 2.5 }}
      >
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", mb: 1.5, gap: 1 }}
        >
          <Chip size="small" label={categoryLabel} />
          <Typography
            variant="labelMedium"
            sx={{ color: "var(--md-sys-color-on-surface-variant)" }}
          >
            {article.minutes} {minutes}
          </Typography>
        </Stack>
        <Typography component="h3" variant="titleMedium">
          <NextMuiLink
            href={href}
            sx={{ color: "var(--md-sys-color-on-surface)" }}
          >
            {article[lang].title}
          </NextMuiLink>
        </Typography>
        <Typography
          variant="bodyMedium"
          sx={{ color: "var(--md-sys-color-on-surface-variant)", mt: 1, mb: 2 }}
        >
          {article[lang].excerpt}
        </Typography>
        <NextMuiLink
          href={href}
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.75,
            mt: "auto",
            color: "var(--md-sys-color-primary)",
          }}
        >
          <Typography variant="labelLarge">{read}</Typography>
          <MaterialSymbol name="arrow_forward" size={18} />
        </NextMuiLink>
      </CardContent>
    </Card>
  );
}

export function LandingPage({
  lang,
  category,
  query = "",
}: {
  lang: Language;
  category: string;
  query?: string;
}) {
  const t = copy[lang];
  const seo = seoCopy[lang];
  const displayed = filterArticles(category, query);
  const complementaryExams = filterArticles("exams");

  const appJsonLd: WithContext<MobileApplication> = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: SITE_NAME,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Android",
    installUrl: playUrl,
    inLanguage: ["fr", "en"],
    description: seo.description,
    screenshot: [
      `${SITE_URL}/images/app-home.webp`,
      `${SITE_URL}/images/app-items.webp`,
    ],
  };

  const websiteJsonLd: WithContext<WebSite> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: lang === "en" ? "en" : "fr",
    description: seo.description,
  };

  const faqJsonLd: WithContext<FAQPage> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang === "en" ? "en" : "fr-CD",
    mainEntity: faqJsonLdEntities(lang),
  };

  return (
    <>
      <HtmlLang lang={lang} />
      <JsonLd data={appJsonLd} />
      <JsonLd data={websiteJsonLd} />
      <JsonLd data={faqJsonLd} />
      <AppShell lang={lang} variant="landing">
        <Box
          component="section"
          id="home"
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1.1fr 0.9fr" },
            alignItems: "center",
            gap: 4,
            pb: { xs: 4, md: 6 },
          }}
        >
          <Box>
            <Chip
              label={t.badge}
              sx={{
                bgcolor: "var(--md-sys-color-primary-container)",
                color: "var(--md-sys-color-on-primary-container)",
              }}
            />
            <Typography
              component="h1"
              variant="displaySmall"
              sx={{
                mt: 2.5,
                fontSize: {
                  xs: "var(--md-sys-typescale-display-small-size)",
                  md: "var(--md-sys-typescale-display-large-size)",
                },
                lineHeight: {
                  xs: "var(--md-sys-typescale-display-small-line)",
                  md: "var(--md-sys-typescale-display-large-line)",
                },
              }}
            >
              {t.headline}{" "}
              <Box
                component="span"
                sx={{ color: "var(--md-sys-color-primary)" }}
              >
                {t.headline2}
              </Box>
            </Typography>
            <Typography
              variant="headlineSmall"
              sx={{ mt: 1, color: "var(--md-sys-color-on-surface-variant)" }}
            >
              {t.headline3}
            </Typography>
            <Typography
              variant="bodyLarge"
              sx={{
                color: "var(--md-sys-color-on-surface-variant)",
                maxWidth: 520,
                mt: 2.5,
              }}
            >
              {t.intro}
            </Typography>
            <Downloads lang={lang} />
            <Stack direction="row" spacing={2} sx={{ mt: 2, flexWrap: "wrap" }}>
              <Stack
                direction="row"
                spacing={0.75}
                sx={{ alignItems: "center" }}
              >
                <Box sx={{ color: "var(--md-sys-color-primary)" }}>
                  <MaterialSymbol name="check_circle" size={18} />
                </Box>
                <Typography variant="bodySmall">{t.free}</Typography>
              </Stack>
              <Stack
                direction="row"
                spacing={0.75}
                sx={{ alignItems: "center" }}
              >
                <Box sx={{ color: "var(--md-sys-color-primary)" }}>
                  <MaterialSymbol name="wifi_off" size={18} />
                </Box>
                <Typography variant="bodySmall">{t.offline}</Typography>
              </Stack>
            </Stack>
            <Button
              href="#features"
              variant="text"
              endIcon={<MaterialSymbol name="arrow_forward" size={18} />}
              sx={{ mt: 2 }}
            >
              {t.learn}
            </Button>
          </Box>
          <PhonePreview lang={lang} />
        </Box>

        <Box
          component="section"
          aria-label={t.numbers}
          sx={{
            bgcolor: "var(--md-sys-color-surface-container-low)",
            borderRadius: "var(--md-sys-shape-xl)",
            border: "1px solid var(--md-sys-color-outline-variant)",
            px: { xs: 2, md: 3 },
            py: 3,
          }}
        >
          <Typography
            variant="bodyMedium"
            sx={{
              textAlign: "center",
              color: "var(--md-sys-color-on-surface-variant)",
            }}
          >
            {t.trusted}
          </Typography>
          <Grid container sx={{ mt: 2 }}>
            {statValues.map((value, index) => (
              <Grid
                key={value}
                size={{ xs: 6, md: 3 }}
                sx={{ textAlign: "center", py: 1 }}
              >
                <Typography
                  variant="headlineMedium"
                  sx={{ color: "var(--md-sys-color-primary)" }}
                >
                  {value}
                </Typography>
                <Typography
                  variant="bodySmall"
                  sx={{ color: "var(--md-sys-color-on-surface-variant)" }}
                >
                  {t.stats[index]}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box component="section" id="features" sx={{ py: { xs: 6, md: 8 } }}>
          <Typography
            variant="labelLarge"
            sx={{ color: "var(--md-sys-color-primary)" }}
          >
            {t.featureLabel}
          </Typography>
          <Typography component="h2" variant="headlineLarge" sx={{ mt: 1 }}>
            {t.featureTitle} {t.featureTitle2}
          </Typography>
          <Typography
            variant="bodyLarge"
            sx={{
              color: "var(--md-sys-color-on-surface-variant)",
              mt: 1.5,
              maxWidth: 640,
            }}
          >
            {t.featureIntro}
          </Typography>
          <Grid container spacing={2} sx={{ mt: 3 }}>
            {t.features.map(([title, text], index) => (
              <Grid key={title} size={{ xs: 12, sm: 6, lg: 3 }}>
                <Card
                  component="article"
                  sx={{
                    height: "100%",
                    p: 2.5,
                    bgcolor: "var(--md-sys-color-surface-container-lowest)",
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: "var(--md-sys-shape-md)",
                      display: "grid",
                      placeItems: "center",
                      mb: 2,
                      bgcolor: "var(--md-sys-color-primary-container)",
                      color: "var(--md-sys-color-on-primary-container)",
                    }}
                  >
                    <MaterialSymbol name={featureIcons[index] ?? "menu_book"} />
                  </Box>
                  <Typography component="h3" variant="titleMedium">
                    {title}
                  </Typography>
                  <Typography
                    variant="bodyMedium"
                    sx={{
                      mt: 1,
                      color: "var(--md-sys-color-on-surface-variant)",
                    }}
                  >
                    {text}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box
          component="section"
          id="complementary-exams"
          sx={{ pb: { xs: 6, md: 8 } }}
        >
          <Typography
            variant="labelLarge"
            sx={{ color: "var(--md-sys-color-primary)" }}
          >
            {t.complementaryExamsLabel}
          </Typography>
          <Typography component="h2" variant="headlineLarge" sx={{ mt: 1 }}>
            {t.complementaryExamsTitle}
          </Typography>
          <Typography
            variant="bodyLarge"
            sx={{
              color: "var(--md-sys-color-on-surface-variant)",
              mt: 1.5,
              maxWidth: 640,
            }}
          >
            {t.complementaryExamsIntro}
          </Typography>
          <Grid container spacing={2} sx={{ mt: 3 }}>
            {complementaryExams.map((article) => (
              <Grid key={article.slug} size={{ xs: 12, md: 4 }}>
                <ArticleCard
                  article={article}
                  lang={lang}
                  read={t.read}
                  minutes={t.minutes}
                />
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box
          component="section"
          id="resources"
          sx={{
            bgcolor: "var(--md-sys-color-surface-container)",
            borderRadius: "var(--md-sys-shape-xl)",
            px: { xs: 2, md: 3 },
            py: { xs: 4, md: 5 },
          }}
        >
          <Typography
            variant="labelLarge"
            sx={{ color: "var(--md-sys-color-primary)" }}
          >
            {t.resourcesLabel}
          </Typography>
          <Typography component="h2" variant="headlineLarge" sx={{ mt: 1 }}>
            {t.resourcesTitle}
          </Typography>
          <Typography
            variant="bodyLarge"
            sx={{ color: "var(--md-sys-color-on-surface-variant)", mt: 1 }}
          >
            {t.resourcesIntro}
          </Typography>
          <Suspense fallback={<Box sx={{ height: 48, mt: 3, mb: 3 }} />}>
            <ResourceFilters lang={lang} activeCategory={category} />
          </Suspense>
          {displayed.length ? (
            <Grid container spacing={2}>
              {displayed.map((article) => (
                <Grid key={article.slug} size={{ xs: 12, md: 6, lg: 4 }}>
                  <ArticleCard
                    article={article}
                    lang={lang}
                    read={t.read}
                    minutes={t.minutes}
                  />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Typography
              variant="bodyLarge"
              sx={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
              {t.searchEmpty}
            </Typography>
          )}
        </Box>

        <FaqSection lang={lang} />

        <Box
          component="section"
          id="about"
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "96px 1fr" },
            gap: 3,
            py: { xs: 4, md: 6 },
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              width: 96,
              height: 96,
              borderRadius: "var(--md-sys-shape-full)",
              bgcolor: "var(--md-sys-color-primary-container)",
              color: "var(--md-sys-color-on-primary-container)",
              display: "grid",
              placeItems: "center",
            }}
          >
            <MaterialSymbol name="school" size={40} />
          </Box>
          <Box>
            <Typography
              variant="labelLarge"
              sx={{ color: "var(--md-sys-color-primary)" }}
            >
              {t.aboutLabel}
            </Typography>
            <Typography component="h2" variant="headlineMedium" sx={{ mt: 1 }}>
              {t.aboutTitle}
            </Typography>
            <Typography
              variant="bodyLarge"
              sx={{ mt: 1.5, color: "var(--md-sys-color-on-surface-variant)" }}
            >
              {t.aboutText}
            </Typography>
            <Typography
              variant="labelLarge"
              sx={{ mt: 2, color: "var(--md-sys-color-primary)" }}
            >
              {t.made}
            </Typography>
          </Box>
        </Box>

        <Box
          component="section"
          sx={{
            bgcolor: "var(--md-sys-color-primary)",
            color: "var(--md-sys-color-on-primary)",
            borderRadius: "var(--md-sys-shape-xl)",
            px: { xs: 3, md: 5 },
            py: { xs: 4, md: 5 },
            mb: 2,
          }}
        >
          <Typography variant="labelLarge">{SITE_NAME}</Typography>
          <Typography component="h2" variant="headlineLarge" sx={{ mt: 1 }}>
            {t.ctaTitle} {t.ctaTitle2}
          </Typography>
          <Typography variant="bodyLarge" sx={{ mt: 1.5 }}>
            {t.ctaText}
          </Typography>
          <Downloads lang={lang} inverted />
        </Box>
      </AppShell>
    </>
  );
}
