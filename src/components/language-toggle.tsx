"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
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
      sx={{
        display: "flex",
        alignItems: "center",
        p: 0.5,
        gap: 0.5,
        borderRadius: "var(--md-sys-shape-full)",
        bgcolor: "var(--md-sys-color-surface-container-high)",
      }}
    >
      {(["fr", "en"] as const).map((code) => {
        const selected = lang === code;
        return (
          <Button
            key={code}
            aria-label={code === "fr" ? "Français" : "English"}
            aria-pressed={selected}
            onClick={() => setLanguage(code)}
            variant={selected ? "tonal" : "text"}
            sx={{
              minWidth: 48,
              minHeight: 40,
              px: 1.5,
              color: selected
                ? "var(--md-sys-color-on-secondary-container)"
                : "var(--md-sys-color-on-surface-variant)",
            }}
          >
            {code.toUpperCase()}
          </Button>
        );
      })}
    </Box>
  );
}
