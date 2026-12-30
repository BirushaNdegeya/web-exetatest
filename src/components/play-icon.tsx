import SvgIcon, { type SvgIconProps } from "@mui/material/SvgIcon";

export function PlayIcon(props: SvgIconProps) {
  return (
    <SvgIcon
      {...props}
      viewBox="0 0 24 28"
      sx={{ width: 23, height: 27, ...props.sx }}
    >
      <path d="M2 2 16 14 2 26Z" fill="currentColor" />
      <path
        d="m4 1 14 11 5-3Z M4 27l14-11 5 3Z M19 12l4 2-4 2Z"
        fill="currentColor"
        opacity=".65"
      />
    </SvgIcon>
  );
}
