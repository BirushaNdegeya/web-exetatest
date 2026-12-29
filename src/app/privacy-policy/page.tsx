import type { Metadata } from "next";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ArticleFooter } from "@/components/site-footer";
import { Brand } from "@/components/brand";
import { NextMuiLink } from "@/components/mui-next";

export const metadata: Metadata = {
  title: "Politique de confidentialité | Exetatest",
  description:
    "Découvrez quelles données Exetatest collecte, pourquoi elles sont utilisées et comment demander leur suppression.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Box component="header" sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Container
          sx={{
            minHeight: { xs: 74, md: 88 },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <NextMuiLink href="/" aria-label="Exetatest">
            <Brand />
          </NextMuiLink>
          <NextMuiLink
            href="/"
            sx={{ display: "inline-flex", alignItems: "center", gap: 1, fontSize: 14 }}
          >
            <ArrowBackIcon sx={{ fontSize: 17 }} />
            Accueil
          </NextMuiLink>
        </Container>
      </Box>
      <Container
        component="main"
        sx={{ maxWidth: 760, py: { xs: 4, md: 7 }, flex: 1 }}
      >
        <Box component="article">
          <Typography
            component="h1"
            sx={{ fontSize: { xs: 34, md: 46 }, lineHeight: 1.2 }}
          >
            Politique de confidentialité
          </Typography>
          <Typography sx={{ mt: 1.5, color: "text.secondary", fontSize: 14 }}>
            Dernière mise à jour : 27 décembre 2026
          </Typography>

          <Box component="section" sx={{ mt: 4 }}>
            <Typography component="h2" sx={{ fontSize: { xs: 24, md: 27 } }}>
              1. Introduction
            </Typography>
            <Typography sx={{ mt: 1.5, color: "text.secondary", lineHeight: 1.9 }}>
              EXETATEST est une application de quiz qui aide les élèves à préparer
              l’Examen d’État en République Démocratique du Congo. Cette politique
              explique quelles données nous collectons, pourquoi, et comment vous
              pouvez demander leur suppression.
            </Typography>
          </Box>

          <Box component="section" sx={{ mt: 4 }}>
            <Typography component="h2" sx={{ fontSize: { xs: 24, md: 27 } }}>
              2. Données collectées
            </Typography>
            <Stack spacing={2} sx={{ mt: 1.5 }}>
              <Typography sx={{ color: "text.secondary", lineHeight: 1.9 }}>
                Lorsque vous vous connectez avec Google, nous recevons votre adresse
                email, votre nom et, le cas échéant, votre photo de profil.
              </Typography>
              <Typography sx={{ color: "text.secondary", lineHeight: 1.9 }}>
                Vous pouvez aussi renseigner votre pays, votre région et votre
                section d’examen. L’application enregistre vos scores, votre
                progression, votre série, l’historique des quiz, les révisions et
                les parties en live.
              </Typography>
              <Typography sx={{ color: "text.secondary", lineHeight: 1.9 }}>
                En mode invité, une partie de ces données reste sur l’appareil
                (progression, section, cache hors ligne). Des données techniques
                comme la plateforme et la version de l’application peuvent aussi
                être traitées pour le bon fonctionnement du service.
              </Typography>
            </Stack>
          </Box>
        </Box>
      </Container>
      <ArticleFooter lang="fr" />
    </>
  );
}
