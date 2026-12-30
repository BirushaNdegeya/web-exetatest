import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { AppShell } from "@/components/app-shell";
import { NextButton } from "@/components/mui-next";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you're looking for doesn't exist or has been moved.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <AppShell lang="fr" variant="document">
      <Box sx={{ maxWidth: 420, mx: "auto", textAlign: "center", py: 8 }}>
        <Typography component="h1" variant="displaySmall">
          404
        </Typography>
        <Typography component="h2" variant="headlineSmall" sx={{ mt: 2 }}>
          Page not found
        </Typography>
        <Typography
          variant="bodyLarge"
          sx={{ mt: 1, color: "var(--md-sys-color-on-surface-variant)" }}
        >
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </Typography>
        <NextButton href="/" variant="contained" sx={{ mt: 3 }}>
          Go home
        </NextButton>
      </Box>
    </AppShell>
  );
}
