"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import MuiLink from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { MaterialSymbol } from "@/components/material-symbol";
import { copy, sectionIds, withSearch, type Language } from "@/lib/exetatest";
import { bottomNavIndexes, navIcons } from "@/lib/nav";

export function BottomNav({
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
    const nodes = bottomNavIndexes
      .map((index) => document.getElementById(sectionIds[index]))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!nodes.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActive(visible.target.id as (typeof sectionIds)[number]);
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.2, 0.5] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [variant]);

  return (
    <Box
      component="nav"
      aria-label={t.mainNav}
      sx={{
        display: { xs: "flex", sm: "none" },
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 20,
        height: "var(--md-sys-layout-navbar)",
        bgcolor: "var(--md-sys-color-surface-container)",
        borderTop: "1px solid var(--md-sys-color-outline-variant)",
        px: 1,
        pb: "env(safe-area-inset-bottom)",
      }}
    >
      {bottomNavIndexes.map((index, shortIndex) => {
        const id = sectionIds[index];
        const href =
          variant === "landing" ? `#${id}` : withSearch("/", { lang, hash: id });
        const selected =
          variant === "article" ? id === "resources" : variant === "landing" && active === id;
        return (
          <MuiLink
            key={id}
            component={variant === "landing" ? "a" : Link}
            href={href}
            aria-current={selected ? "page" : undefined}
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 0.5,
              minHeight: 48,
              color: selected
                ? "var(--md-sys-color-on-surface)"
                : "var(--md-sys-color-on-surface-variant)",
              textDecoration: "none",
            }}
          >
            <Box
              sx={{
                width: 64,
                height: 32,
                display: "grid",
                placeItems: "center",
                borderRadius: "var(--md-sys-shape-full)",
                bgcolor: selected
                  ? "var(--md-sys-color-secondary-container)"
                  : "transparent",
                color: selected
                  ? "var(--md-sys-color-on-secondary-container)"
                  : "inherit",
              }}
            >
              <MaterialSymbol name={navIcons[index]} filled={selected} />
            </Box>
            <Typography variant="labelMedium" sx={{ color: "inherit" }}>
              {t.navShort[shortIndex]}
            </Typography>
          </MuiLink>
        );
      })}
    </Box>
  );
}
