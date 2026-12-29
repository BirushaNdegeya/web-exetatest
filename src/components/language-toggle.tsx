"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { copy, type Language } from "@/lib/exetatest";

export function LanguageToggle({ lang }: { lang: Language }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const t = copy[lang];

  function setLanguage(next: Language) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("lang", next);
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  }

  return (
    <Box
      role="group"
      aria-label={t.chooseLanguage}
      sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
    >
      <Button
        aria-label="Français"
        aria-pressed={lang === "fr"}
        onClick={() => setLanguage("fr")}
        sx={{
          minWidth: 48,
          minHeight: 48,
          px: 0.75,
          py: 0.5,
          fontSize: 12,
          fontWeight: 800,
          color: lang === "fr" ? "primary.main" : "text.secondary",
        }}
      >
        FR
      </Button>
      <Divider orientation="vertical" flexItem sx={{ my: 0.75 }} />
      <Button
        aria-label="English"
        aria-pressed={lang === "en"}
        onClick={() => setLanguage("en")}
        sx={{
          minWidth: 48,
          minHeight: 48,
          px: 0.75,
          py: 0.5,
          fontSize: 12,
          fontWeight: 800,
          color: lang === "en" ? "primary.main" : "text.secondary",
        }}
      >
        EN
      </Button>
    </Box>
  );
}
