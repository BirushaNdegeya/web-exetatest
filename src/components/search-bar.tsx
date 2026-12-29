"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Box from "@mui/material/Box";
import InputBase from "@mui/material/InputBase";
import { MaterialSymbol } from "@/components/material-symbol";
import { copy, type Language } from "@/lib/exetatest";

function SearchBarFields({
  lang,
  initialQuery,
}: {
  lang: Language;
  initialQuery: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = copy[lang];
  const [value, setValue] = useState(initialQuery);

  function submit(next: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (next.trim()) params.set("q", next.trim());
    else params.delete("q");
    if (!params.get("lang")) params.set("lang", lang);
    router.push(`/?${params.toString()}#resources`);
  }

  return (
    <Box
      component="form"
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        submit(value);
      }}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        width: "100%",
        maxWidth: 720,
        minHeight: 48,
        px: 2,
        borderRadius: "var(--md-sys-shape-full)",
        bgcolor: "var(--md-sys-color-surface-container-high)",
        color: "var(--md-sys-color-on-surface)",
        border: "1px solid transparent",
        "&:focus-within": {
          bgcolor: "var(--md-sys-color-surface-container-highest)",
          borderColor: "var(--md-sys-color-outline-variant)",
        },
      }}
    >
      <MaterialSymbol name="search" />
      <InputBase
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            submit(value);
          }
        }}
        placeholder={t.searchPlaceholder}
        inputProps={{ "aria-label": t.searchLabel }}
        sx={{
          flex: 1,
          color: "var(--md-sys-color-on-surface)",
          fontSize: "var(--md-sys-typescale-body-large-size)",
          lineHeight: "var(--md-sys-typescale-body-large-line)",
          letterSpacing: "var(--md-sys-typescale-body-large-tracking)",
          "& input::placeholder": {
            color: "var(--md-sys-color-on-surface-variant)",
            opacity: 1,
          },
        }}
      />
    </Box>
  );
}

export function SearchBar({ lang }: { lang: Language }) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  return <SearchBarFields key={initialQuery} lang={lang} initialQuery={initialQuery} />;
}
