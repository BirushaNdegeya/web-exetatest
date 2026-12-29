import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { NextButton } from "@/components/mui-next";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you're looking for doesn't exist or has been moved.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        px: 2,
        textAlign: "center",
      }}
    >
      <Box sx={{ maxWidth: 420 }}>
        <Typography component="h1" sx={{ fontSize: 72, fontWeight: 800 }}>
          404
        </Typography>
        <Typography component="h2" sx={{ mt: 2, fontSize: 22 }}>
          Page not found
        </Typography>
        <Typography sx={{ mt: 1, color: "text.secondary" }}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </Typography>
        <NextButton href="/" variant="contained" sx={{ mt: 3 }}>
          Go home
        </NextButton>
      </Box>
    </Box>
  );
}
