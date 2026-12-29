import Image from "next/image";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export function Brand({ compact = false }: { compact?: boolean }) {
  const size = compact ? 32 : 36;
  return (
    <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.25 }}>
      <Image
        src="/images/exetatest-icon.svg"
        alt=""
        width={size}
        height={size}
        priority
        style={{ borderRadius: "var(--md-sys-shape-md)" }}
      />
      <Typography
        component="span"
        variant="titleLarge"
        sx={{ color: "var(--md-sys-color-on-surface)" }}
      >
        Exetatest
      </Typography>
    </Box>
  );
}
