import Image from "next/image";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export function Brand({ compact = false }: { compact?: boolean }) {
  const size = compact ? 33 : 38;
  return (
    <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.25 }}>
      <Image
        src="/images/exetatest-icon.svg"
        alt=""
        width={size}
        height={size}
        priority
        style={{ borderRadius: 11 }}
      />
      <Typography
        component="span"
        sx={{
          fontWeight: 900,
          fontSize: compact ? 25 : 27,
          letterSpacing: "-1.2px",
          lineHeight: 1,
        }}
      >
        exeta
        <Box component="span" sx={{ color: "primary.main" }}>
          test
        </Box>
        <Box component="span" sx={{ color: "primary.main" }}>
          .
        </Box>
      </Typography>
    </Box>
  );
}
