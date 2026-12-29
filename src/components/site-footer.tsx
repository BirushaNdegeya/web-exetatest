import NorthEastIcon from "@mui/icons-material/NorthEast";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import MuiLink from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Brand } from "@/components/brand";
import { copy, facebookUrl, sectionIds, type Language } from "@/lib/exetatest";

function Flag() {
  return (
    <Box
      component="span"
      aria-hidden
      sx={{
        width: 15,
        height: 11,
        display: "inline-block",
        borderRadius: "2px",
        background: "linear-gradient(150deg, #3D6F86 40%, #C9A227 41%, #C44536 46%, #C44536 56%, #C9A227 57%, #3D6F86 62%)",
      }}
    />
  );
}

export function SiteFooter({ lang }: { lang: Language }) {
  const t = copy[lang];

  return (
    <Box component="footer" sx={{ pt: { xs: 5, md: 8 } }}>
      <Container>
        <Grid container spacing={4} sx={{ pb: 5 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <MuiLink href="#home" aria-label="Exetatest">
              <Brand compact />
            </MuiLink>
            <Typography sx={{ mt: 2, fontSize: 13, color: "text.secondary", maxWidth: 235, lineHeight: 1.85 }}>
              {t.footerText}
            </Typography>
          </Grid>
          <Grid size={{ xs: 6, md: 2 }}>
            <Typography component="h3" sx={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.3, mb: 2 }}>
              {t.navigation}
            </Typography>
            <Stack spacing={1.25}>
              {t.nav.map((name, index) => (
                <MuiLink key={name} href={`#${sectionIds[index]}`} sx={{ fontSize: 13, color: "text.secondary" }}>
                  {name}
                </MuiLink>
              ))}
            </Stack>
          </Grid>
          <Grid size={{ xs: 6, md: 4 }}>
            <Typography component="h3" sx={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.3, mb: 2 }}>
              {t.legal}
            </Typography>
            <Stack spacing={1.25}>
              <MuiLink href="https://www.exetatest.live/privacy-policy" sx={{ fontSize: 13, color: "text.secondary" }}>
                {t.privacy}
              </MuiLink>
              <MuiLink href="https://www.exetatest.live/terms-of-service" sx={{ fontSize: 13, color: "text.secondary" }}>
                {t.terms}
              </MuiLink>
              <MuiLink href="https://www.exetatest.live/delete-data-request" sx={{ fontSize: 13, color: "text.secondary" }}>
                {t.delete}
              </MuiLink>
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 2 }}>
            <Typography component="h3" sx={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.3, mb: 2 }}>
              {t.follow}
            </Typography>
            <MuiLink
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ display: "inline-flex", alignItems: "center", gap: 1, color: "text.secondary", fontSize: 13 }}
            >
              <Box
                component="span"
                sx={{
                  width: 25,
                  height: 25,
                  display: "grid",
                  placeItems: "center",
                  border: 1,
                  borderColor: "divider",
                  borderRadius: 1,
                  color: "primary.main",
                  fontWeight: 900,
                }}
              >
                f
              </Box>
              Facebook
              <NorthEastIcon sx={{ fontSize: 15 }} />
            </MuiLink>
          </Grid>
        </Grid>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{
            justifyContent: "space-between",
            borderTop: 1,
            borderColor: "divider",
            py: 2.5,
            color: "text.secondary",
            fontSize: 12,
          }}
        >
          <Typography sx={{ fontSize: 12 }}>© 2026 Exetatest. {t.rights}</Typography>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Typography sx={{ fontSize: 12 }}>{t.footerNote}</Typography>
            <Flag />
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

export function ArticleFooter({ lang }: { lang: Language }) {
  const t = copy[lang];
  return (
    <Box component="footer" sx={{ borderTop: 1, borderColor: "divider" }}>
      <Container sx={{ py: 3 }}>
        <Typography sx={{ color: "text.secondary", fontSize: 13 }}>
          © 2026 Exetatest. {t.rights}
        </Typography>
      </Container>
    </Box>
  );
}
