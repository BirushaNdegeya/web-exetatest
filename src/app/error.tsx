"use client";

import { useEffect } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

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
        <Typography component="h1" sx={{ fontSize: 22, fontWeight: 700 }}>
          This page didn&apos;t load
        </Typography>
        <Typography sx={{ mt: 1, color: "text.secondary" }}>
          Something went wrong on our end. You can try refreshing or head back home.
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mt: 3, justifyContent: "center", flexWrap: "wrap" }}>
          <Button variant="contained" onClick={() => retry()}>
            Try again
          </Button>
          <Button variant="outlined" href="/">
            Go home
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
