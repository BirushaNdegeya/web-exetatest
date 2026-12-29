"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import Box from "@mui/material/Box";
import theme from "@/theme";
import { googleSans } from "@/lib/fonts";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme} defaultMode="system">
        <CssBaseline />
        <Box
          className={googleSans.variable}
          sx={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            fontFamily:
              "var(--font-google-sans), Google Sans, Roboto, Inter, Helvetica, Arial, sans-serif",
            bgcolor: "var(--md-sys-color-surface)",
            color: "var(--md-sys-color-on-surface)",
          }}
        >
          {children}
        </Box>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
