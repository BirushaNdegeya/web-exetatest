import Image from "next/image";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { copy, type Language } from "@/lib/exetatest";

const SCREENSHOT_WIDTH = 576;
const SCREENSHOT_HEIGHT = 888;

function PhoneShot({
  src,
  alt,
  preload = false,
}: {
  src: string;
  alt: string;
  preload?: boolean;
}) {
  return (
    <Box
      sx={{
        width: "100%",
        borderRadius: "28px",
        border: "6px solid var(--md-sys-color-on-surface)",
        overflow: "hidden",
        bgcolor: "var(--md-sys-color-surface)",
      }}
    >
      <Image
        src={src}
        alt={alt}
        width={SCREENSHOT_WIDTH}
        height={SCREENSHOT_HEIGHT}
        sizes="(max-width: 600px) 46vw, (max-width: 1200px) 200px, 230px"
        preload={preload || undefined}
        loading={preload ? undefined : "eager"}
        fetchPriority={preload ? "high" : "low"}
        style={{ width: "100%", height: "auto", display: "block" }}
      />
    </Box>
  );
}

export function PhonePreview({ lang }: { lang: Language }) {
  const t = copy[lang];

  return (
    <Box
      aria-label={t.preview}
      sx={{
        position: "relative",
        minHeight: { xs: 280, sm: 340, md: 500 },
        display: "flex",
        justifyContent: "center",
        alignItems: { xs: "flex-start", md: "center" },
        gap: { xs: 1.5, md: 2 },
        pb: 3,
      }}
    >
      <Box
        sx={{
          width: { xs: "46%", sm: 200, md: 230 },
          maxWidth: 230,
          zIndex: 2,
        }}
      >
        <PhoneShot src="/images/app-home.webp" alt={t.previewHome} preload />
      </Box>
      <Box
        sx={{
          width: { xs: "46%", sm: 180, md: 200 },
          maxWidth: 200,
          zIndex: 1,
          mt: { md: 4 },
        }}
      >
        <PhoneShot src="/images/app-items.webp" alt={t.previewItems} />
      </Box>
      <Typography
        variant="bodySmall"
        sx={{
          position: "absolute",
          bottom: 0,
          color: "var(--md-sys-color-on-surface-variant)",
        }}
      >
        {t.previewNote}
      </Typography>
    </Box>
  );
}
