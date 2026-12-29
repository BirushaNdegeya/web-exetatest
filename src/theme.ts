"use client";

import { Roboto } from "next/font/google";
import { createTheme } from "@mui/material/styles";

export const roboto = Roboto({
  weight: ["300", "400", "500", "700", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

declare module "@mui/material/styles" {
  interface Palette {
    sage: Palette["primary"];
    mint: Palette["primary"];
    warm: Palette["primary"];
    sky: Palette["primary"];
    lilac: Palette["primary"];
  }
  interface PaletteOptions {
    sage?: PaletteOptions["primary"];
    mint?: PaletteOptions["primary"];
    warm?: PaletteOptions["primary"];
    sky?: PaletteOptions["primary"];
    lilac?: PaletteOptions["primary"];
  }
}

const theme = createTheme({
  cssVariables: false,
  palette: {
    mode: "light",
    primary: {
      main: "#2F6A3A",
      dark: "#24532D",
      light: "#4C8A56",
      contrastText: "#F7FBF4",
    },
    secondary: {
      main: "#F0F3E4",
      contrastText: "#2C3328",
    },
    background: {
      default: "#FBFAF4",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#2C3328",
      secondary: "#6B7264",
    },
    divider: "#E4E6DC",
    error: {
      main: "#C44536",
    },
    sage: { main: "#E7F0DC", contrastText: "#2F6A3A" },
    mint: { main: "#D5E8C8", contrastText: "#2F6A3A" },
    warm: { main: "#F8EFD4", contrastText: "#A36B24" },
    sky: { main: "#E4F0F6", contrastText: "#3D6F86" },
    lilac: { main: "#EEE6F4", contrastText: "#6B4F86" },
  },
  typography: {
    fontFamily: "var(--font-roboto), Roboto, Helvetica, Arial, sans-serif",
    h1: {
      fontWeight: 900,
      letterSpacing: "-0.04em",
      lineHeight: 1.09,
    },
    h2: {
      fontWeight: 800,
      letterSpacing: "-0.03em",
      lineHeight: 1.23,
    },
    h3: {
      fontWeight: 800,
      letterSpacing: "-0.02em",
    },
    button: {
      fontWeight: 800,
      textTransform: "none",
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: "smooth",
          scrollPaddingTop: 100,
        },
        body: {
          backgroundColor: "#FBFAF4",
          fontFamily: "var(--font-roboto), Roboto, Helvetica, Arial, sans-serif",
        },
        "@media (prefers-reduced-motion: reduce)": {
          html: { scrollBehavior: "auto" },
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
      },
    },
    MuiCard: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          border: "1px solid #E4E6DC",
        },
      },
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
        color: "inherit",
      },
    },
    MuiContainer: {
      defaultProps: {
        maxWidth: "lg",
      },
    },
    MuiLink: {
      defaultProps: {
        underline: "none",
      },
    },
  },
});

export default theme;
