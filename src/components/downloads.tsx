import LanguageIcon from "@mui/icons-material/Language";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { PlayIcon } from "@/components/play-icon";
import { copy, playUrl, webUrl, type Language } from "@/lib/exetatest";

export function Downloads({
  lang,
  inverted = false,
}: {
  lang: Language;
  inverted?: boolean;
}) {
  const t = copy[lang];

  return (
    <Box sx={{ mt: 3.5 }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.5}
        sx={{ alignItems: { xs: "stretch", sm: "center" } }}
      >
        <Button
          href={playUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="contained"
          sx={{
            height: 61,
            px: 1.75,
            gap: 1.25,
            justifyContent: "flex-start",
            bgcolor: inverted ? "background.paper" : "primary.main",
            color: inverted ? "primary.main" : "primary.contrastText",
            border: "1px solid",
            borderColor: inverted ? "background.paper" : "primary.main",
            "&:hover": {
              bgcolor: inverted ? "grey.100" : "primary.dark",
              transform: "translateY(-3px)",
            },
          }}
        >
          <PlayIcon />
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start", lineHeight: 1.15 }}>
            <Typography component="small" sx={{ fontSize: 8, fontWeight: 700, letterSpacing: 1 }}>
              {t.playSmall}
            </Typography>
            <Typography component="strong" sx={{ fontSize: 20, fontWeight: 800 }}>
              Google Play
            </Typography>
          </Box>
          <NorthEastIcon sx={{ ml: "auto", fontSize: 17, display: { xs: "none", md: "inline-flex" } }} />
        </Button>
        <Button
          href={webUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="outlined"
          sx={{
            height: 61,
            px: 1.75,
            gap: 1.25,
            justifyContent: "flex-start",
            bgcolor: inverted ? "transparent" : "background.paper",
            color: inverted ? "primary.contrastText" : "text.primary",
            borderColor: inverted ? "rgba(255,255,255,0.35)" : "divider",
            "&:hover": {
              transform: "translateY(-3px)",
              borderColor: inverted ? "primary.contrastText" : "primary.main",
            },
          }}
        >
          <LanguageIcon sx={{ fontSize: 27 }} />
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start", lineHeight: 1.15 }}>
            <Typography component="small" sx={{ fontSize: 8, fontWeight: 700, letterSpacing: 1 }}>
              {t.webSmall}
            </Typography>
            <Typography component="strong" sx={{ fontSize: 20, fontWeight: 800 }}>
              {t.web}
            </Typography>
          </Box>
          <NorthEastIcon sx={{ ml: "auto", fontSize: 17, display: { xs: "none", md: "inline-flex" } }} />
        </Button>
      </Stack>
      <Typography
        sx={{
          mt: 1,
          fontSize: 11,
          color: inverted ? "primary.contrastText" : "text.secondary",
          opacity: inverted ? 0.7 : 1,
          textAlign: inverted ? "center" : { xs: "left", sm: "right" },
          maxWidth: inverted ? "none" : 402,
        }}
      >
        {t.ios}
      </Typography>
    </Box>
  );
}
