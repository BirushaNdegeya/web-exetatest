"use client";

import { useEffect } from "react";
import type { Language } from "@/lib/exetatest";

export function HtmlLang({ lang }: { lang: Language }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return null;
}
