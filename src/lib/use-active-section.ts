"use client";

import { useEffect, useState } from "react";
import { sectionIds } from "@/lib/exetatest";

type NavVariant = "landing" | "article" | "document";

function currentLandingSection() {
  const marker = 96;
  let current: (typeof sectionIds)[number] = sectionIds[0];
  for (const id of sectionIds) {
    const node = document.getElementById(id);
    if (node && node.getBoundingClientRect().top <= marker) {
      current = id;
    }
  }
  return current;
}

export function useActiveSection(variant: NavVariant = "landing") {
  const [landingActive, setLandingActive] = useState<(typeof sectionIds)[number]>(
    sectionIds[0],
  );

  useEffect(() => {
    if (variant !== "landing") return;

    const update = () => setLandingActive(currentLandingSection());
    const frame = window.requestAnimationFrame(update);

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    window.addEventListener("resize", update);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
      window.removeEventListener("resize", update);
    };
  }, [variant]);

  if (variant === "article") return "resources";
  if (variant === "document") return null;
  return landingActive;
}
