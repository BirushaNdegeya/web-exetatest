import { Suspense } from "react";
import Image from "next/image";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WifiOffIcon from "@mui/icons-material/WifiOff";
import SchoolIcon from "@mui/icons-material/School";
import ChatBubbleOutlinedIcon from "@mui/icons-material/ChatBubbleOutlined";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import MuiLink from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Downloads } from "@/components/downloads";
import { NextMuiLink } from "@/components/mui-next";
import { HtmlLang } from "@/components/html-lang";
import { JsonLd } from "@/components/json-ld";
import { PhonePreview } from "@/components/phone-preview";
import { ResourceFilters } from "@/components/resource-filters";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  categories,
  copy,
  filterArticles,
  playUrl,
  seoCopy,
  withSearch,
  type Language,
} from "@/lib/exetatest";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import type { MobileApplication, WebSite, WithContext } from "schema-dts";

const featureIcons = [ChatBubbleOutlinedIcon, MenuBookIcon, TrendingUpIcon, WifiOffIcon];
const statValues = ["500+", "7+", "4", "100%"];

function Flag() {
  return (
    <Box
      component="span"
      aria-hidden
      sx={{
        width: 15,
        height: 11,
        display: "inline-block",
        borderRadius: "2px",
        background:
          "linear-gradient(150deg, #3D6F86 40%, #C9A227 41%, #C44536 46%, #C44536 56%, #C9A227 57%, #3D6F86 62%)",
      }}
    />
  );
}

export function LandingPage({ lang, category }: { lang: Language; category: string }) {
  const t = copy[lang];
  const seo = seoCopy[lang];
  const displayed = filterArticles(category).slice(0, category === "all" ? 3 : 4);

  const appJsonLd: WithContext<MobileApplication> = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: SITE_NAME,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Android",
    installUrl: playUrl,
    inLanguage: ["fr", "en"],
    description: seo.description,
  };

  const websiteJsonLd: WithContext<WebSite> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: lang === "en" ? "en" : "fr",
    description: seo.description,
  };

  return (
    <>
      <HtmlLang lang={lang} />
      <JsonLd data={appJsonLd} />
      <JsonLd data={websiteJsonLd} />
      <MuiLink
        href="#main"
        sx={{
          position: "fixed",
          top: -100,
          left: 20,
          bgcolor: "primary.main",
          color: "primary.contrastText",
          zIndex: 200,
          px: 1.5,
          py: 1.25,
          "&:focus": { top: 12 },
        }}
      >
        {t.skip}
      </MuiLink>
      <SiteHeader lang={lang} />
      <Box component="main" id="main">
        <Container
          component="section"
          id="home"
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.07fr 1fr" },
            alignItems: "center",
            minHeight: { md: 655 },
            gap: 3,
            pt: { xs: 4.5, md: 4 },
            pb: 4,
          }}
        >
          <Box>
            <Stack
              direction="row"
              spacing={1}
              sx={{
                display: "inline-flex",
                alignItems: "center",
                bgcolor: "secondary.main",
                border: 1,
                borderColor: "divider",
                borderRadius: 30,
                px: 1.5,
                py: 1,
              }}
            >
              <Box sx={{ width: 5, height: 5, bgcolor: "primary.main", borderRadius: "50%" }} />
              <Typography sx={{ color: "primary.main", fontSize: 10, fontWeight: 900, letterSpacing: 1.15 }}>
                {t.badge}
              </Typography>
            </Stack>
            <Typography
              component="h1"
              sx={{
                mt: 3,
                fontSize: { xs: 36, sm: 45, md: 57 },
                fontWeight: 400,
                lineHeight: { xs: "44px", sm: "52px", md: "64px" },
                letterSpacing: { xs: "0px", sm: "0px", md: "-0.25px" },
              }}
            >
              {t.headline}
              <br />
              <Box component="span" sx={{ color: "primary.main", position: "relative", display: "inline-block" }}>
                {t.headline2}
                <Box
                  component="svg"
                  viewBox="0 0 380 16"
                  preserveAspectRatio="none"
                  aria-hidden
                  sx={{ position: "absolute", bottom: -6, left: 0, width: "100%", height: 12, stroke: "mint.main", strokeWidth: 5, fill: "none", zIndex: -1 }}
                >
                  <path d="M3 11Q160-4 377 8" />
                </Box>
              </Box>
              <br />
              <Box component="span" sx={{ fontSize: { xs: 24, md: 28 }, lineHeight: { xs: "32px", md: "36px" }, letterSpacing: "0px", display: "inline-block", mt: 1 }}>
                {t.headline3}
              </Box>
            </Typography>
            <Typography sx={{ color: "text.secondary", fontSize: 15, lineHeight: 1.9, maxWidth: 445, mt: 3 }}>
              {t.intro}
            </Typography>
            <Downloads lang={lang} />
            <Stack direction="row" spacing={2.5} sx={{ mt: 2.25, color: "text.secondary", flexWrap: "wrap" }}>
              <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                <CheckCircleIcon sx={{ fontSize: 15, color: "primary.main" }} />
                <Typography sx={{ fontSize: 12 }}>{t.free}</Typography>
              </Stack>
              <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                <WifiOffIcon sx={{ fontSize: 15, color: "primary.main" }} />
                <Typography sx={{ fontSize: 12 }}>{t.offline}</Typography>
              </Stack>
            </Stack>
            <MuiLink
              href="#features"
              sx={{ display: "inline-flex", alignItems: "center", gap: 1.25, color: "primary.main", fontSize: 13, fontWeight: 800, mt: 3.5 }}
            >
              {t.learn}
              <ArrowForwardIcon sx={{ fontSize: 16 }} />
            </MuiLink>
          </Box>
          <PhonePreview lang={lang} />
        </Container>

        <Container
          component="section"
          aria-label={t.numbers}
          sx={{ borderTop: 1, borderBottom: 1, borderColor: "divider", py: 3.5 }}
        >
          <Stack direction="row" spacing={1.25} sx={{ justifyContent: "center", alignItems: "center", color: "text.secondary" }}>
            <SchoolIcon sx={{ color: "primary.main", fontSize: 21 }} />
            <Typography sx={{ fontSize: 13 }}>{t.trusted}</Typography>
          </Stack>
          <Grid container sx={{ mt: 2.75 }}>
            {statValues.map((value, index) => (
              <Grid
                key={value}
                size={{ xs: 6, md: 3 }}
                sx={{
                  textAlign: "center",
                  borderRight: { md: index === 3 ? 0 : 1 },
                  borderColor: "divider",
                  py: 1,
                }}
              >
                <Typography sx={{ fontSize: { xs: 30, md: 34 }, color: "primary.main", fontWeight: 900 }}>{value}</Typography>
                <Typography sx={{ fontSize: 12, color: "text.secondary" }}>{t.stats[index]}</Typography>
              </Grid>
            ))}
          </Grid>
        </Container>

        <Container component="section" id="features" sx={{ py: { xs: 6.5, md: 10 } }}>
          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ color: "primary.main", fontSize: 11, fontWeight: 900, letterSpacing: 1.65 }}>{t.featureLabel}</Typography>
            <Typography component="h2" sx={{ mt: 1.75, fontSize: { xs: 27, md: 35 } }}>
              {t.featureTitle}
              <br />
              {t.featureTitle2}
            </Typography>
            <Typography sx={{ color: "text.secondary", mt: 2, maxWidth: 560, mx: "auto" }}>{t.featureIntro}</Typography>
          </Box>
          <Grid container spacing={2} sx={{ mt: 4.5 }}>
            {t.features.map(([title, text], index) => {
              const Icon = featureIcons[index] ?? MenuBookIcon;
              const tones = [
                { bg: "sage.main", color: "primary.main" },
                { bg: "warm.main", color: "warm.contrastText" },
                { bg: "sky.main", color: "sky.contrastText" },
                { bg: "lilac.main", color: "lilac.contrastText" },
              ] as const;
              return (
                <Grid key={title} size={{ xs: 12, sm: 6, md: 3 }}>
                  <Card component="article" sx={{ height: "100%", p: 2, position: "relative" }}>
                    <Box
                      sx={{
                        width: 49,
                        height: 49,
                        borderRadius: 1.5,
                        display: "grid",
                        placeItems: "center",
                        mb: 2.5,
                        bgcolor: tones[index].bg,
                        color: tones[index].color,
                      }}
                    >
                      <Icon />
                    </Box>
                    <Typography component="h3" sx={{ fontSize: 16, mb: 1.25, maxWidth: 180 }}>
                      {title}
                    </Typography>
                    <Typography sx={{ fontSize: 13, lineHeight: 1.85, color: "text.secondary" }}>{text}</Typography>
                    <Typography sx={{ position: "absolute", right: 22, top: 25, fontSize: 12, color: "divider", fontWeight: 800 }}>
                      0{index + 1}
                    </Typography>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Container>

        <Container
          component="section"
          id="complementary-exams"
          sx={{ pb: { xs: 6.5, md: 9 } }}
        >
          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ color: "primary.main", fontSize: 11, fontWeight: 900, letterSpacing: 1.65 }}>
              {t.complementaryExamsLabel}
            </Typography>
            <Typography component="h2" sx={{ mt: 1.75, fontSize: { xs: 27, md: 35 } }}>
              {t.complementaryExamsTitle}
            </Typography>
            <Typography sx={{ color: "text.secondary", mt: 2, maxWidth: 560, mx: "auto" }}>
              {t.complementaryExamsIntro}
            </Typography>
          </Box>
          <Grid container spacing={2} sx={{ mt: 3.5 }}>
            {t.complementaryExams.map(([format, title, description]) => (
              <Grid key={title} size={{ xs: 12, sm: 6, md: 3 }}>
                <Card component="article" sx={{ height: "100%", p: 2 }}>
                  <Typography
                    component="p"
                    sx={{ color: "primary.main", fontSize: 11, fontWeight: 900, letterSpacing: 1.2 }}
                  >
                    {format}
                  </Typography>
                  <Typography component="h3" sx={{ fontSize: 16, mt: 1.5, mb: 1.25 }}>
                    {title}
                  </Typography>
                  <Typography sx={{ fontSize: 13, lineHeight: 1.85, color: "text.secondary" }}>
                    {description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>

        <Box component="section" id="resources" sx={{ bgcolor: "secondary.main", py: { xs: 5.5, md: 8 }, borderTop: 1, borderBottom: 1, borderColor: "divider" }}>
          <Container>
            <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
              <Box>
                <Typography sx={{ color: "primary.main", fontSize: 11, fontWeight: 900, letterSpacing: 1.65 }}>{t.resourcesLabel}</Typography>
                <Typography component="h2" sx={{ mt: 1.5, fontSize: { xs: 27, md: 32 } }}>
                  {t.resourcesTitle}
                </Typography>
                <Typography sx={{ color: "text.secondary", mt: 1.25 }}>{t.resourcesIntro}</Typography>
              </Box>
              <Box sx={{ display: { xs: "none", md: "flex" }, color: "primary.main", transform: "rotate(-9deg)", gap: 0.75 }}>
                <MenuBookIcon sx={{ fontSize: 45 }} />
                <AutoAwesomeIcon />
              </Box>
            </Stack>
            <Suspense fallback={<Box sx={{ height: 48, mt: 3.5, mb: 3.5 }} />}>
              <ResourceFilters lang={lang} activeCategory={category} />
            </Suspense>
            <Grid container spacing={2.5}>
              {displayed.map((article) => {
                const href = withSearch(`/resources/${article.slug}`, { lang });
                return (
                  <Grid key={article.slug} size={{ xs: 12, md: 4 }}>
                    <Card component="article" sx={{ height: "100%", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                      <NextMuiLink href={href} aria-label={article[lang].title} sx={{ position: "relative", display: "block", height: 180 }}>
                        <Image
                          src={article.image}
                          alt={article[lang].title}
                          width={720}
                          height={720}
                          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 55%" }}
                        />
                        <Box
                          sx={{
                            position: "absolute",
                            right: 13,
                            bottom: 13,
                            width: 31,
                            height: 31,
                            borderRadius: "50%",
                            bgcolor: "background.paper",
                            display: "grid",
                            placeItems: "center",
                          }}
                        >
                          <NorthEastIcon sx={{ fontSize: 19 }} />
                        </Box>
                      </NextMuiLink>
                      <CardContent sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                        <Stack direction="row" sx={{ justifyContent: "space-between", mb: 1.5 }}>
                          <Typography sx={{ fontSize: 11, fontWeight: 800, color: "primary.main", px: 1, py: 0.5, borderRadius: 1, bgcolor: "secondary.main" }}>
                            {categories.find((item) => item.id === article.category)?.[lang]}
                          </Typography>
                          <Stack direction="row" spacing={0.5} sx={{ alignItems: "center", color: "text.secondary" }}>
                            <AccessTimeIcon sx={{ fontSize: 12 }} />
                            <Typography sx={{ fontSize: 11 }}>
                              {article.minutes} {t.minutes}
                            </Typography>
                          </Stack>
                        </Stack>
                        <Typography component="h3" sx={{ fontSize: 18 }}>
                          <NextMuiLink href={href} sx={{ color: "inherit" }}>
                            {article[lang].title}
                          </NextMuiLink>
                        </Typography>
                        <Typography sx={{ fontSize: 13, lineHeight: 1.8, color: "text.secondary", mt: 1.25, mb: 2 }}>
                          {article[lang].excerpt}
                        </Typography>
                        <NextMuiLink
                          href={href}
                          sx={{ display: "inline-flex", alignItems: "center", gap: 1, color: "primary.main", fontWeight: 800, fontSize: 13, mt: "auto" }}
                        >
                          {t.read}
                          <ArrowForwardIcon sx={{ fontSize: 15 }} />
                        </NextMuiLink>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>
          </Container>
        </Box>

        <Container
          component="section"
          id="about"
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "170px 1fr" },
            maxWidth: 850,
            gap: { xs: 3.5, md: 6 },
            py: { xs: 6, md: 8 },
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              width: { xs: 93, md: 150 },
              height: { xs: 93, md: 150 },
              bgcolor: "sage.main",
              color: "primary.main",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              position: "relative",
            }}
          >
            <SchoolIcon sx={{ fontSize: { xs: 35, md: 47 } }} />
            <Box sx={{ position: "absolute", top: 0, right: 2, color: "warm.contrastText", p: 1, borderRadius: "50%", bgcolor: "warm.main" }}>
              <AutoAwesomeIcon sx={{ fontSize: 18 }} />
            </Box>
          </Box>
          <Box>
            <Typography sx={{ color: "primary.main", fontSize: 11, fontWeight: 900, letterSpacing: 1.65 }}>{t.aboutLabel}</Typography>
            <Typography component="h2" sx={{ mt: 1.25, fontSize: { xs: 26, md: 27 } }}>
              {t.aboutTitle}
            </Typography>
            <Typography sx={{ fontSize: 14, lineHeight: 1.85, color: "text.secondary", mt: 2 }}>{t.aboutText}</Typography>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center", color: "primary.main", mt: 2 }}>
              <Flag />
              <Typography sx={{ fontSize: 12, fontWeight: 800 }}>{t.made}</Typography>
            </Stack>
          </Box>
        </Container>

        <Container sx={{ pb: 2 }}>
          <Box
            component="section"
            sx={{
              bgcolor: "primary.main",
              color: "primary.contrastText",
              textAlign: "center",
              borderRadius: 3,
              px: { xs: 2, md: 4 },
              py: { xs: 4.5, md: 5.5 },
              position: "relative",
              overflow: "hidden",
            }}
          >
            <AutoAwesomeIcon sx={{ position: "absolute", top: 24, left: 24, color: "mint.main" }} />
            <Typography sx={{ opacity: 0.65, fontSize: 11, fontWeight: 900, letterSpacing: 1.65 }}>EXETATEST</Typography>
            <Typography component="h2" sx={{ mt: 1.5, fontSize: { xs: 30, md: 38 } }}>
              {t.ctaTitle}
              <br />
              {t.ctaTitle2}
            </Typography>
            <Typography sx={{ mt: 1.75, opacity: 0.85 }}>{t.ctaText}</Typography>
            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <Downloads lang={lang} inverted />
            </Box>
            <Stack direction="row" spacing={0.75} sx={{ justifyContent: "center", mt: 1.5, opacity: 0.85 }}>
              <CheckCircleIcon sx={{ fontSize: 14 }} />
              <Typography sx={{ fontSize: 12 }}>{t.free}</Typography>
            </Stack>
          </Box>
        </Container>
      </Box>
      <SiteFooter lang={lang} />
    </>
  );
}
