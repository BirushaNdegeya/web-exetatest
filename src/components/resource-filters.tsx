"use client";

import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MaterialSymbol } from "@/components/material-symbol";
import { categories, copy, type Language } from "@/lib/exetatest";

const icons = [
  "grid_view",
  "science",
  "school",
  "public",
  "translate",
  "assignment",
];

export function ResourceFilters({
  lang,
  activeCategory,
}: {
  lang: Language;
  activeCategory: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const t = copy[lang];

  function setCategory(category: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("category", category);
    if (!params.get("lang")) params.set("lang", lang);
    router.push(`${pathname}?${params.toString()}#resources`);
  }

  return (
    <Stack
      direction="row"
      spacing={1}
      useFlexGap
      role="group"
      aria-label={t.resourceCategories}
      sx={{ flexWrap: "wrap", mt: 3, mb: 3 }}
    >
      {categories.map((category, index) => {
        const active = activeCategory === category.id;
        return (
          <Chip
            key={category.id}
            clickable
            aria-pressed={active}
            onClick={() => setCategory(category.id)}
            icon={
              <MaterialSymbol name={icons[index] ?? "grid_view"} size={18} />
            }
            label={category[lang]}
            variant={active ? "filled" : "outlined"}
            sx={{
              minHeight: 32,
              bgcolor: active
                ? "var(--md-sys-color-secondary-container)"
                : "transparent",
              color: active
                ? "var(--md-sys-color-on-secondary-container)"
                : "var(--md-sys-color-on-surface-variant)",
              "& .MuiChip-icon": { color: "inherit", ml: 1 },
            }}
          />
        );
      })}
    </Stack>
  );
}
