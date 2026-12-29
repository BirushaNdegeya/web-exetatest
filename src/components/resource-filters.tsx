"use client";

import GridViewIcon from "@mui/icons-material/GridView";
import ScienceIcon from "@mui/icons-material/Science";
import SchoolIcon from "@mui/icons-material/School";
import PublicIcon from "@mui/icons-material/Public";
import TranslateIcon from "@mui/icons-material/Translate";
import AssignmentIcon from "@mui/icons-material/Assignment";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { categories, copy, type Language } from "@/lib/exetatest";

const icons = [GridViewIcon, ScienceIcon, SchoolIcon, PublicIcon, TranslateIcon, AssignmentIcon];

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
      sx={{ flexWrap: "wrap", mt: 3.5, mb: 3.5 }}
    >
      {categories.map((category, index) => {
        const Icon = icons[index] ?? GridViewIcon;
        const active = activeCategory === category.id;
        return (
          <Button
            key={category.id}
            aria-pressed={active}
            onClick={() => setCategory(category.id)}
            startIcon={<Icon sx={{ fontSize: 15 }} />}
            sx={{
              height: 32,
              minHeight: 48,
              borderRadius: 8,
              border: 1,
              borderColor: active ? "primary.main" : "divider",
              bgcolor: active ? "primary.main" : "transparent",
              color: active ? "primary.contrastText" : "text.secondary",
              fontSize: 12,
              fontWeight: 700,
              px: 1.75,
              py: 1,
              "&:hover": {
                bgcolor: active ? "primary.dark" : "background.paper",
              },
            }}
          >
            {category[lang]}
          </Button>
        );
      })}
    </Stack>
  );
}
