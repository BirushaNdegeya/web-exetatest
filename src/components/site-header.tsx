import { Suspense } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Toolbar from "@mui/material/Toolbar";
import { Brand } from "@/components/brand";
import { LanguageToggle } from "@/components/language-toggle";
import { MaterialSymbol } from "@/components/material-symbol";
import { MobileNav } from "@/components/mobile-nav";
import { NextMuiLink } from "@/components/mui-next";
import { SearchBar } from "@/components/search-bar";
import { ThemeToggle } from "@/components/theme-toggle";
import { copy, playUrl, withSearch, type Language } from "@/lib/exetatest";

export function SiteHeader({
  lang,
  variant = "landing",
}: {
  lang: Language;
  variant?: "landing" | "article" | "document";
}) {
  const t = copy[lang];

  return (
    <AppBar
      component="header"
      position="sticky"
      sx={{
        bgcolor: "var(--md-sys-color-surface)",
        color: "var(--md-sys-color-on-surface)",
        borderBottom: "1px solid var(--md-sys-color-outline-variant)",
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          minHeight: "var(--md-sys-layout-appbar)",
          px: { xs: 1, sm: 2, lg: 3 },
          gap: { xs: 1, sm: 2 },
        }}
      >
        <MobileNav lang={lang} />
        <NextMuiLink
          href={variant === "landing" ? "#home" : withSearch("/", { lang })}
          aria-label="Exetatest"
          sx={{ display: "inline-flex", flexShrink: 0 }}
        >
          <Brand compact />
        </NextMuiLink>
        <Box
          sx={{
            display: { xs: "none", sm: "flex" },
            flex: 1,
            justifyContent: "center",
            px: 2,
          }}
        >
          <Suspense fallback={<Box sx={{ width: "100%", maxWidth: 720, height: 48 }} />}>
            <SearchBar lang={lang} />
          </Suspense>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 0.5, sm: 1 }, ml: "auto" }}>
          <Suspense fallback={<Box sx={{ width: 104, height: 40 }} />}>
            <LanguageToggle lang={lang} />
          </Suspense>
          <ThemeToggle lang={lang} />
          <Button
            href={playUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            startIcon={<MaterialSymbol name="download" size={18} />}
            sx={{ display: { xs: "none", md: "inline-flex" } }}
          >
            {t.download}
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
