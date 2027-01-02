import type { MetadataRoute } from "next";
import { seoCopy } from "@/lib/exetatest";
import { SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: seoCopy.fr.defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#7be12d",
    theme_color: "#7be12d",
    icons: [
      {
        src: "/icon-150x150.png",
        sizes: "150x150",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-maskable-150x150.png",
        sizes: "150x150",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-maskable-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
