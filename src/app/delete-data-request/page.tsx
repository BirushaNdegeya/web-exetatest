import type { Metadata } from "next";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { ArticleFooter } from "@/components/site-footer";
import { Brand } from "@/components/brand";
import { DataDeletionRequestForm } from "@/components/data-deletion-request-form";
import { NextMuiLink } from "@/components/mui-next";

export const metadata: Metadata = {
  title: "Demande de suppression des données | Exetatest",
  description:
    "Demandez la suppression de votre compte EXETATEST et de vos données personnelles.",
};

export default function DeleteDataRequestPage() {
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
            sx={{ fontSize: { xs: 32, md: 42 }, lineHeight: 1.2 }}
          >
            Demande de suppression de données
          </Typography>
          <Typography sx={{ mt: 2, color: "text.secondary", lineHeight: 1.9 }}>
            Conformément au RGPD et à la loi congolaise sur le numérique, vous
            pouvez demander la suppression de vos données EXETATEST.
          </Typography>
          <Typography sx={{ mt: 1, color: "text.secondary", lineHeight: 1.9 }}>
            Cette page est aussi disponible sur le web :
            {" https://www.exetatest.live/delete-data-request"}
          </Typography>
          <Box sx={{ mt: 4 }}>
            <DataDeletionRequestForm />
          </Box>
        </Box>
      </Container>
      <ArticleFooter lang="fr" />
    </>
  );
}
