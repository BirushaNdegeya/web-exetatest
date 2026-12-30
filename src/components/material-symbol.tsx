import Box from "@mui/material/Box";

export function MaterialSymbol({
  name,
  filled = false,
  size = 24,
  label,
}: {
  name: string;
  filled?: boolean;
  size?: number;
  label?: string;
}) {
  return (
    <Box
      component="span"
      className={
        filled
          ? "material-symbols-outlined filled"
          : "material-symbols-outlined"
      }
      aria-hidden={label ? undefined : "true"}
      aria-label={label}
      role={label ? undefined : "presentation"}
      sx={{
        fontSize: size,
        width: size,
        height: size,
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      {name}
    </Box>
  );
}
