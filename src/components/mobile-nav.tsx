"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import MuiLink from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Brand } from "@/components/brand";
import { MaterialSymbol } from "@/components/material-symbol";
import { copy, playUrl, sectionIds, withSearch, type Language } from "@/lib/exetatest";
import { navIcons } from "@/lib/nav";

export function MobileNav({ lang }: { lang: Language }) {
  const [open, setOpen] = useState(false);
  const t = copy[lang];

  return (
    <Box sx={{ display: { xs: "inline-flex", sm: "none" } }}>
      <IconButton
        aria-label={t.menu}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen(true)}
      >
        <MaterialSymbol name="menu" />
      </IconButton>
      <Drawer
        id="mobile-navigation"
        anchor="left"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 320,
              borderRadius: "0 var(--md-sys-shape-xl) var(--md-sys-shape-xl) 0",
              p: 2,
            },
          },
        }}
      >
        <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", mb: 2 }}>
          <Brand compact />
          <IconButton aria-label={t.closeMenu} onClick={() => setOpen(false)}>
            <MaterialSymbol name="close" />
          </IconButton>
        </Stack>
        <Stack component="nav" aria-label={t.mainNav} spacing={0.5}>
          {t.nav.map((label, index) => (
            <MuiLink
              key={label}
              href={withSearch("/", { lang, hash: sectionIds[index] })}
              onClick={() => setOpen(false)}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                minHeight: 56,
                px: 2,
                borderRadius: "var(--md-sys-shape-full)",
                color: "var(--md-sys-color-on-surface)",
              }}
            >
              <MaterialSymbol name={navIcons[index]} />
              <Typography variant="labelLarge">{label}</Typography>
            </MuiLink>
          ))}
          <Button
            href={playUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            onClick={() => setOpen(false)}
            sx={{ mt: 2 }}
          >
            {t.download}
          </Button>
        </Stack>
      </Drawer>
    </Box>
  );
}
