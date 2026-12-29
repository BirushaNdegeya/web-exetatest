"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import MuiLink from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { MaterialSymbol } from "@/components/material-symbol";
import { copy, sectionIds, withSearch, type Language } from "@/lib/exetatest";
import { navIcons } from "@/lib/nav";

export function NavRail({
  lang,
  variant = "landing",
}: {
  lang: Language;
  variant?: "landing" | "article" | "document";
}) {
  const t = copy[lang];
  const [active, setActive] = useState<(typeof sectionIds)[number]>(sectionIds[0]);

  useEffect(() => {
    if (variant !== "landing") return;
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id as (typeof sectionIds)[number]);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.15, 0.4, 0.7] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [variant]);

  return (
    <Box
      component="nav"
      aria-label={t.mainNav}
      sx={{
        display: { xs: "none", sm: "flex" },
        flexDirection: "column",
        position: "sticky",
        top: "var(--md-sys-layout-appbar)",
        alignSelf: "flex-start",
        height: "calc(100vh - var(--md-sys-layout-appbar))",
        width: { sm: "var(--md-sys-layout-rail-compact)", lg: "var(--md-sys-layout-drawer)" },
        px: { sm: 1, lg: 1.5 },
        py: 1.5,
        bgcolor: "var(--md-sys-color-surface)",
        flexShrink: 0,
      }}
    >
      <Stack spacing={0.5}>
        {t.nav.map((label, index) => {
          const id = sectionIds[index];
          const href =
            variant === "landing"
              ? `#${id}`
              : withSearch("/", { lang, hash: id });
          const selected =
            variant === "article"
              ? id === "resources"
              : variant === "document"
                ? false
                : active === id;

          return (
            <MuiLink
              key={id}
              component={variant === "landing" ? "a" : Link}
              href={href}
              aria-current={selected ? "page" : undefined}
              sx={{
                display: "flex",
                flexDirection: { sm: "column", lg: "row" },
                alignItems: "center",
                justifyContent: { sm: "center", lg: "flex-start" },
                gap: { sm: 0.5, lg: 1.5 },
                minHeight: { sm: 56, lg: 56 },
                px: { sm: 0.5, lg: 2 },
                py: { sm: 1, lg: 0 },
                borderRadius: "var(--md-sys-shape-full)",
                textDecoration: "none",
                color: selected
                  ? "var(--md-sys-color-on-secondary-container)"
                  : "var(--md-sys-color-on-surface-variant)",
                bgcolor: selected
                  ? "var(--md-sys-color-secondary-container)"
                  : "transparent",
                transition:
                  "background-color var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-emphasized)",
                "&:hover": {
                  bgcolor: selected
                    ? "var(--md-sys-color-secondary-container)"
                    : "color-mix(in srgb, var(--md-sys-color-on-surface) 8%, transparent)",
                },
              }}
            >
              <MaterialSymbol name={navIcons[index]} filled={selected} />
              <Typography
                variant="labelMedium"
                sx={{
                  display: { sm: "block", lg: "none" },
                  textAlign: "center",
                  color: "inherit",
                }}
              >
                {t.navRail[index]}
              </Typography>
              <Typography
                variant="labelLarge"
                sx={{ display: { sm: "none", lg: "block" }, color: "inherit" }}
              >
                {label}
              </Typography>
            </MuiLink>
          );
        })}
      </Stack>
    </Box>
  );
}
