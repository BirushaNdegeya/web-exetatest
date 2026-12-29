import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { AppShell } from "@/components/app-shell";
import { NextButton } from "@/components/mui-next";

export const metadata: Metadata = {
  title: "Ressource introuvable / Resource not found",
  robots: { index: false, follow: false },
};

export default function ResourceNotFound() {
  return (
    <AppShell lang="fr" variant="document">
      <Box sx={{ maxWidth: 560, py: 6 }}>
        <Typography component="h1" variant="headlineLarge" sx={{ mb: 2 }}>
          Ressource introuvable / Resource not found
        </Typography>
        <NextButton href="/" variant="contained">
          Accueil / Home
        </NextButton>
      </Box>
    </AppShell>
  );
}
