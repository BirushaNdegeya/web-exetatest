import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";

export default function Loading() {
  return (
    <Box
      sx={{
        minHeight: "60vh",
        display: "grid",
        placeItems: "center",
        gap: 2,
      }}
    >
      <CircularProgress sx={{ color: "var(--md-sys-color-primary)" }} />
      <Typography
        variant="bodyMedium"
        sx={{ color: "var(--md-sys-color-on-surface-variant)" }}
      >
        Chargement… / Loading…
      </Typography>
    </Box>
  );
}
