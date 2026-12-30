import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import MuiLink from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Brand } from "@/components/brand";
import { MaterialSymbol } from "@/components/material-symbol";
import { copy, facebookUrl, sectionIds, type Language } from "@/lib/exetatest";

export function SiteFooter({
  lang,
  compact = false,
}: {
  lang: Language;
  compact?: boolean;
}) {
  const t = copy[lang];

  if (compact) {
    return (
      <Box component="footer" sx={{ px: { xs: 2, sm: 3, lg: 4 }, pb: 3 }}>
        <Divider
          sx={{ mb: 2, borderColor: "var(--md-sys-color-outline-variant)" }}
        />
        <Typography
          variant="bodySmall"
          sx={{ color: "var(--md-sys-color-on-surface-variant)" }}
        >
          © 2026 Exetatest. {t.rights}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      component="footer"
      sx={{
        px: { xs: 2, sm: 3, lg: 4 },
        pt: 4,
        pb: 3,
        bgcolor: "var(--md-sys-color-surface-container-low)",
        borderTop: "1px solid var(--md-sys-color-outline-variant)",
      }}
    >
      <Grid container spacing={4} sx={{ pb: 3 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <MuiLink
            href="#home"
            aria-label="Exetat Test"
            sx={{ color: "inherit" }}
          >
            <Brand />
          </MuiLink>
          <Typography
            variant="bodyMedium"
            sx={{
              mt: 2,
              color: "var(--md-sys-color-on-surface-variant)",
              maxWidth: 280,
            }}
          >
            {t.footerText}
          </Typography>
        </Grid>
        <Grid size={{ xs: 6, md: 2 }}>
          <Typography variant="titleSmall" sx={{ mb: 2 }}>
            {t.navigation}
          </Typography>
          <Stack spacing={1.25}>
            {t.nav.map((name, index) => (
              <MuiLink
                key={name}
                href={`#${sectionIds[index]}`}
                sx={{ color: "var(--md-sys-color-on-surface-variant)" }}
              >
                <Typography variant="bodyMedium">{name}</Typography>
              </MuiLink>
            ))}
          </Stack>
        </Grid>
        <Grid size={{ xs: 6, md: 4 }}>
          <Typography variant="titleSmall" sx={{ mb: 2 }}>
            {t.legal}
          </Typography>
          <Stack spacing={1.25}>
            <MuiLink
              href="/privacy-policy"
              sx={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
              <Typography variant="bodyMedium">{t.privacy}</Typography>
            </MuiLink>
            <MuiLink
              href="/terms-of-service"
              sx={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
              <Typography variant="bodyMedium">{t.terms}</Typography>
            </MuiLink>
            <MuiLink
              href="/delete-data-request"
              sx={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
              <Typography variant="bodyMedium">{t.delete}</Typography>
            </MuiLink>
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 2 }}>
          <Typography variant="titleSmall" sx={{ mb: 2 }}>
            {t.follow}
          </Typography>
          <MuiLink
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              color: "var(--md-sys-color-on-surface-variant)",
            }}
          >
            <MaterialSymbol name="public" size={20} />
            <Typography variant="bodyMedium">Facebook</Typography>
          </MuiLink>
        </Grid>
      </Grid>
      <Divider sx={{ borderColor: "var(--md-sys-color-outline-variant)" }} />
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.5}
        sx={{ justifyContent: "space-between", pt: 2 }}
      >
        <Typography
          variant="bodySmall"
          sx={{ color: "var(--md-sys-color-on-surface-variant)" }}
        >
          © 2026 Exetatest. {t.rights}
        </Typography>
        <Typography
          variant="bodySmall"
          sx={{ color: "var(--md-sys-color-on-surface-variant)" }}
        >
          {t.footerNote}
        </Typography>
      </Stack>
    </Box>
  );
}

export function ArticleFooter({ lang }: { lang: Language }) {
  return <SiteFooter lang={lang} compact />;
}
