import Box from "@mui/material/Box";
import MuiLink from "@mui/material/Link";
import { BottomNav } from "@/components/bottom-nav";
import { NavRail } from "@/components/nav-rail";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { copy, type Language } from "@/lib/exetatest";

export function AppShell({
  lang,
  variant = "landing",
  children,
}: {
  lang: Language;
  variant?: "landing" | "article" | "document";
  children: React.ReactNode;
}) {
  const t = copy[lang];

  return (
    <>
      <MuiLink
        href="#main"
        sx={{
          position: "fixed",
          top: -100,
          left: 20,
          bgcolor: "var(--md-sys-color-primary)",
          color: "var(--md-sys-color-on-primary)",
          zIndex: 200,
          px: 2,
          py: 1.25,
          borderRadius: "var(--md-sys-shape-full)",
          "&:focus": { top: 12 },
        }}
      >
        {t.skip}
      </MuiLink>
      <SiteHeader lang={lang} variant={variant} />
      <Box sx={{ display: "flex", flex: 1, minHeight: 0 }}>
        <NavRail lang={lang} variant={variant} />
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            bgcolor: "var(--md-sys-color-surface)",
            pb: { xs: "calc(var(--md-sys-layout-navbar) + 8px)", sm: 0 },
          }}
        >
          <Box
            component="main"
            id="main"
            sx={{
              flex: 1,
              px: { xs: 2, sm: 3, lg: 4 },
              py: { xs: 3, md: 4 },
            }}
          >
            {children}
          </Box>
          <SiteFooter lang={lang} compact={variant !== "landing"} />
        </Box>
      </Box>
      <BottomNav lang={lang} variant={variant} />
    </>
  );
}
