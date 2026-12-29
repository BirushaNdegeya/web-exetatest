"use client";

import { useState } from "react";
import Link from "next/link";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import MuiLink from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { copy, playUrl, sectionIds, type Language } from "@/lib/exetatest";

export function MobileNav({ lang }: { lang: Language }) {
  const [open, setOpen] = useState(false);
  const t = copy[lang];

  return (
    <Box sx={{ display: { xs: "inline-flex", md: "none" } }}>
      <IconButton
        aria-label={t.menu}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen(true)}
        sx={{ color: "primary.main" }}
      >
        <MenuIcon />
      </IconButton>
      <Dialog
        id="mobile-navigation"
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="xs"
        aria-labelledby="mobile-navigation-title"
        slotProps={{
          paper: {
            sx: {
              margin: 0,
              borderRadius: "28px 28px 0 0",
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              maxWidth: "none",
              width: "100%",
            },
          },
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", px: 2, pt: 2 }}>
          <Typography id="mobile-navigation-title" component="h2" sx={{ fontSize: 16, fontWeight: 800 }}>
            {t.mainNav}
          </Typography>
          <IconButton aria-label={lang === "fr" ? "Fermer le menu" : "Close menu"} onClick={() => setOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>
        <DialogContent>
          <Stack component="nav" aria-label={t.mainNav} spacing={1.5}>
            {t.nav.map((label, index) => (
              <MuiLink
                key={label}
                component={Link}
                href={`/#${sectionIds[index]}`}
                onClick={() => setOpen(false)}
                sx={{ fontWeight: 700, color: "text.primary", py: 0.5 }}
              >
                {label}
              </MuiLink>
            ))}
            <Button
              href={playUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              onClick={() => setOpen(false)}
              sx={{ mt: 1 }}
            >
              {t.download}
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>
    </Box>
  );
}
