"use client";

import IconButton from "@mui/material/IconButton";
import { useColorScheme } from "@mui/material/styles";
import { MaterialSymbol } from "@/components/material-symbol";
import { copy, type Language } from "@/lib/exetatest";

export function ThemeToggle({ lang }: { lang: Language }) {
  const { mode, setMode, systemMode } = useColorScheme();
  const t = copy[lang];
  const resolved = mode === "system" ? systemMode : mode;
  const next = resolved === "dark" ? "light" : "dark";

  return (
    <IconButton
      aria-label={next === "dark" ? t.themeDark : t.themeLight}
      onClick={() => setMode(next)}
    >
      <MaterialSymbol name={resolved === "dark" ? "light_mode" : "dark_mode"} />
    </IconButton>
  );
}
