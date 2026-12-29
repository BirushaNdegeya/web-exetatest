"use client";

import Link from "next/link";
import Button, { type ButtonProps } from "@mui/material/Button";
import MuiLink, { type LinkProps } from "@mui/material/Link";

export function NextMuiLink(props: LinkProps<typeof Link>) {
  return <MuiLink component={Link} {...props} />;
}

export function NextButton(props: ButtonProps<typeof Link>) {
  return <Button component={Link} {...props} />;
}
