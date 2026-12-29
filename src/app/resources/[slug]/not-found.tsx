import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { NextButton } from "@/components/mui-next";

export const metadata: Metadata = {
  title: "Ressource introuvable / Resource not found",
  robots: { index: false, follow: false },
};

export default function ResourceNotFound() {
  return (
    <Container component="main" sx={{ py: 8 }}>
      <Box>
        <Typography component="h1" sx={{ fontSize: 36, mb: 2 }}>
          Ressource introuvable / Resource not found
        </Typography>
        <NextButton href="/" variant="contained">
          Accueil / Home
        </NextButton>
      </Box>
    </Container>
  );
}
