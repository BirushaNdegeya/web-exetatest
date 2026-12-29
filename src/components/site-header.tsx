import { Suspense } from "react";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import MuiLink from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";
import { Brand } from "@/components/brand";
import { NextMuiLink } from "@/components/mui-next";
import { LanguageToggle } from "@/components/language-toggle";
import { MobileNav } from "@/components/mobile-nav";
import { copy, playUrl, sectionIds, withSearch, type Language } from "@/lib/exetatest";

export function SiteHeader({
  lang,
  variant = "landing",
}: {
  lang: Language;
  variant?: "landing" | "article";
}) {
  const t = copy[lang];

  return (
    <AppBar
      component="header"
      position="sticky"
      sx={{
        bgcolor: "background.default",
        color: "text.primary",
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Container>
        <Toolbar disableGutters sx={{ minHeight: { xs: 74, md: 88 }, gap: 2, justifyContent: "space-between" }}>
          <NextMuiLink
            href={variant === "article" ? withSearch("/", { lang }) : "#home"}
            aria-label="Exetatest"
            sx={{ display: "inline-flex" }}
          >
            <Brand />
          </NextMuiLink>
          {variant === "landing" ? (
            <Stack
              component="nav"
              aria-label={t.mainNav}
              direction="row"
              spacing={3.5}
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              {t.nav.map((label, index) => (
                <MuiLink
                  key={label}
                  href={`#${sectionIds[index]}`}
                  sx={{
                    color: index === 0 ? "primary.main" : "text.secondary",
                    fontSize: 13,
                    fontWeight: 700,
                    py: 3,
                  }}
                >
                  {label}
                </MuiLink>
              ))}
            </Stack>
          ) : null}
          <Stack direction="row" spacing={{ xs: 1, md: 2 }} sx={{ alignItems: "center" }}>
            <Suspense fallback={<Box sx={{ width: 64, height: 28 }} />}>
              <LanguageToggle lang={lang} />
            </Suspense>
            {variant === "landing" ? (
              <>
                <Button
                  href={playUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="contained"
                  endIcon={<NorthEastIcon sx={{ fontSize: 17 }} />}
                  sx={{ display: { xs: "none", sm: "inline-flex" }, px: 2, py: 1.25, fontSize: 13 }}
                >
                  {t.download}
                </Button>
                <MobileNav lang={lang} />
              </>
            ) : null}
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
