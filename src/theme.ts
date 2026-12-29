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
      fontSize: 57,
      lineHeight: "64px",
      fontWeight: 400,
      letterSpacing: "-0.25px",
    },
    h2: {
      fontSize: 28,
      lineHeight: "36px",
      fontWeight: 400,
      letterSpacing: "0px",
    },
    h3: {
      fontSize: 24,
      lineHeight: "32px",
      fontWeight: 400,
      letterSpacing: "0px",
    },
    body1: {
      fontSize: 16,
      lineHeight: "24px",
      letterSpacing: "0.5px",
    },
    body2: {
      fontSize: 14,
      lineHeight: "20px",
      letterSpacing: "0.25px",
    },
    button: {
      fontSize: 14,
      lineHeight: "20px",
      fontWeight: 500,
      letterSpacing: "0.1px",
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
          minWidth: 48,
          minHeight: 40,
          borderRadius: 9999,
          paddingLeft: 24,
          paddingRight: 24,
          fontSize: 14,
          lineHeight: "20px",
          fontWeight: 500,
          letterSpacing: "0.1px",
          "& .MuiButton-startIcon": {
            marginLeft: 0,
            marginRight: 8,
            "& > *": { fontSize: 18 },
          },
          "& .MuiButton-endIcon": {
            marginLeft: 8,
            marginRight: 0,
            "& > *": { fontSize: 18 },
          },
        },
        outlined: {
          borderWidth: 1,
          "&:hover": { borderWidth: 1 },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          width: 48,
          height: 48,
          borderRadius: 9999,
          "& .MuiSvgIcon-root": { fontSize: 24 },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            minHeight: 56,
            borderRadius: 4,
          },
          "& .MuiOutlinedInput-input": {
            fontSize: 16,
            lineHeight: "24px",
          },
          "& .MuiFormHelperText-root": {
            marginTop: 4,
            marginLeft: 16,
            marginRight: 16,
            fontSize: 12,
            lineHeight: "16px",
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          height: 32,
          borderRadius: 8,
          fontSize: 14,
          lineHeight: "20px",
          fontWeight: 500,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          minWidth: 280,
          maxWidth: 560,
          borderRadius: 28,
          padding: 24,
          boxShadow: "var(--m3-elev-3)",
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 12,
          boxShadow: "var(--m3-elev-2)",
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
          borderRadius: 12,
          padding: 16,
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
