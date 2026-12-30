import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { AppShell } from "@/components/app-shell";
import { MaterialSymbol } from "@/components/material-symbol";
import { NextMuiLink } from "@/components/mui-next";

export function DocumentShell({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <AppShell lang="fr" variant="document">
      <Box sx={{ maxWidth: 760, mx: "auto" }}>
        <NextMuiLink
          href="/"
          sx={{ display: "inline-flex", alignItems: "center", gap: 1, mb: 3 }}
        >
          <MaterialSymbol name="arrow_back" size={20} />
          <Typography variant="labelLarge">Accueil</Typography>
        </NextMuiLink>
        <Box component="article">
          <Typography component="h1" variant="headlineLarge">
            {title}
          </Typography>
          {updated ? (
            <Typography
              variant="bodyMedium"
              sx={{ mt: 1.5, color: "var(--md-sys-color-on-surface-variant)" }}
            >
              {updated}
            </Typography>
          ) : null}
          <Box sx={{ overflowWrap: "anywhere" }}>{children}</Box>
        </Box>
      </Box>
    </AppShell>
  );
}

export function DocumentSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Box component="section" sx={{ mt: 4 }}>
      <Typography component="h2" variant="headlineSmall">
        {title}
      </Typography>
      <Box sx={{ mt: 1.5, color: "var(--md-sys-color-on-surface-variant)" }}>
        {children}
      </Box>
    </Box>
  );
}
