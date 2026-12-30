import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { MaterialSymbol } from "@/components/material-symbol";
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
    <Box sx={{ mt: 3 }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.5}
        sx={{ alignItems: { xs: "stretch", sm: "center" } }}
      >
        <Button
          href={playUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant={inverted ? "tonal" : "contained"}
          sx={{
            height: 56,
            px: 2,
            gap: 1.25,
            justifyContent: "flex-start",
            bgcolor: inverted
              ? "var(--md-sys-color-primary-container)"
              : "var(--md-sys-color-primary)",
            color: inverted
              ? "var(--md-sys-color-on-primary-container)"
              : "var(--md-sys-color-on-primary)",
          }}
        >
          <PlayIcon />
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
          >
            <Typography variant="labelSmall">{t.playSmall}</Typography>
            <Typography variant="titleMedium">Google Play</Typography>
          </Box>
        </Button>
        <Button
          href={webUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="outlined"
          sx={{
            height: 56,
            px: 2,
            gap: 1.25,
            justifyContent: "flex-start",
            color: inverted
              ? "var(--md-sys-color-on-primary)"
              : "var(--md-sys-color-on-surface)",
            borderColor: inverted
              ? "var(--md-sys-color-on-primary)"
              : "var(--md-sys-color-outline)",
          }}
        >
          <MaterialSymbol name="language" />
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
          >
            <Typography variant="labelSmall">{t.webSmall}</Typography>
            <Typography variant="titleMedium">{t.web}</Typography>
          </Box>
        </Button>
      </Stack>
      <Typography
        variant="bodySmall"
        sx={{
          mt: 1,
          color: inverted
            ? "var(--md-sys-color-on-primary)"
            : "var(--md-sys-color-on-surface-variant)",
        }}
      >
        {t.ios}
      </Typography>
    </Box>
  );
}
