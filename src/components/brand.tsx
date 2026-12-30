import Image from "next/image";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export function Brand() {
  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        flexShrink: 0,
      }}
    >
      <Image
        src="/images/exetatest-icon.svg"
        alt=""
        width={36}
        height={36}
        preload
        style={{
          borderRadius: "var(--md-sys-shape-sm)",
          height: 36,
          width: 36,
          objectFit: "contain",
        }}
      />
      <Stack sx={{ gap: "1px", minWidth: 0 }}>
        <Typography
          component="span"
          variant="titleSmall"
          sx={{ color: "var(--md-sys-color-on-surface)", whiteSpace: "nowrap" }}
        >
          Exetat Test
        </Typography>
        <Typography
          component="span"
          variant="labelSmall"
          sx={{
            color: "var(--md-sys-color-on-surface-variant)",
            whiteSpace: "nowrap",
          }}
        >
          Items RDC
        </Typography>
      </Stack>
    </Box>
  );
}
