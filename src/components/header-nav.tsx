"use client";

import Box from "@mui/material/Box";
import MuiLink from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { NextMuiLink } from "@/components/mui-next";
import { copy, sectionIds, withSearch, type Language } from "@/lib/exetatest";
import { useActiveSection } from "@/lib/use-active-section";

export function HeaderNav({
  lang,
  variant = "landing",
}: {
  lang: Language;
  variant?: "landing" | "article" | "document";
}) {
  const t = copy[lang];
  const active = useActiveSection(variant);

  return (
    <Box
      component="nav"
      aria-label={t.mainNav}
      sx={{
        display: { xs: "none", sm: "flex" },
        alignItems: "center",
        gap: { sm: 0.25, md: 0.5, lg: 1 },
        minWidth: 0,
        flex: 1,
      }}
    >
      {t.nav.map((label, index) => {
        const id = sectionIds[index];
        const href =
          variant === "landing"
            ? `#${id}`
            : withSearch("/", { lang, hash: id });
        const selected = active === id;
        const LinkComponent = variant === "landing" ? MuiLink : NextMuiLink;

        return (
          <LinkComponent
            key={id}
            href={href}
            aria-current={selected ? "page" : undefined}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: 40,
              px: { sm: 1, md: 1.25, lg: 1.5 },
              borderRadius: "var(--md-sys-shape-full)",
              color: selected
                ? "var(--md-sys-color-primary)"
                : "var(--md-sys-color-on-surface-variant)",
              textDecoration: "none",
              whiteSpace: "nowrap",
              "&:hover": {
                color: selected
                  ? "var(--md-sys-color-primary)"
                  : "var(--md-sys-color-on-surface)",
                bgcolor:
                  "color-mix(in srgb, var(--md-sys-color-on-surface) 8%, transparent)",
              },
            }}
          >
            <Typography
              variant="labelLarge"
              sx={{
                display: { sm: "inline", lg: "none" },
                color: "inherit",
              }}
            >
              {t.navRail[index]}
            </Typography>
            <Typography
              variant="labelLarge"
              sx={{ display: { sm: "none", lg: "inline" }, color: "inherit" }}
            >
              {label}
            </Typography>
          </LinkComponent>
        );
      })}
    </Box>
  );
}
