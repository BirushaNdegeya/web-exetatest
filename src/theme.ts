"use client";

import type { CSSProperties } from "react";
import { createTheme } from "@mui/material/styles";

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    tonal: true;
  }
}

declare module "@mui/material/styles" {
  interface TypographyVariants {
    displayLarge: CSSProperties;
    displayMedium: CSSProperties;
    displaySmall: CSSProperties;
    headlineLarge: CSSProperties;
    headlineMedium: CSSProperties;
    headlineSmall: CSSProperties;
    titleLarge: CSSProperties;
    titleMedium: CSSProperties;
    titleSmall: CSSProperties;
    bodyLarge: CSSProperties;
    bodyMedium: CSSProperties;
    bodySmall: CSSProperties;
    labelLarge: CSSProperties;
    labelMedium: CSSProperties;
    labelSmall: CSSProperties;
  }

  interface TypographyVariantsOptions {
    displayLarge?: CSSProperties;
    displayMedium?: CSSProperties;
    displaySmall?: CSSProperties;
    headlineLarge?: CSSProperties;
    headlineMedium?: CSSProperties;
    headlineSmall?: CSSProperties;
    titleLarge?: CSSProperties;
    titleMedium?: CSSProperties;
    titleSmall?: CSSProperties;
    bodyLarge?: CSSProperties;
    bodyMedium?: CSSProperties;
    bodySmall?: CSSProperties;
    labelLarge?: CSSProperties;
    labelMedium?: CSSProperties;
    labelSmall?: CSSProperties;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    displayLarge: true;
    displayMedium: true;
    displaySmall: true;
    headlineLarge: true;
    headlineMedium: true;
    headlineSmall: true;
    titleLarge: true;
    titleMedium: true;
    titleSmall: true;
    bodyLarge: true;
    bodyMedium: true;
    bodySmall: true;
    labelLarge: true;
    labelMedium: true;
    labelSmall: true;
  }
}

const fontFamily =
  "var(--font-google-sans), Google Sans, Roboto, Inter, Helvetica, Arial, sans-serif";

const type = {
  displayLarge: {
    fontFamily,
    fontSize: "57px",
    lineHeight: "64px",
    fontWeight: 400,
    letterSpacing: "-0.25px",
  },
  displayMedium: {
    fontFamily,
    fontSize: "45px",
    lineHeight: "52px",
    fontWeight: 400,
    letterSpacing: "0px",
  },
  displaySmall: {
    fontFamily,
    fontSize: "36px",
    lineHeight: "44px",
    fontWeight: 400,
    letterSpacing: "0px",
  },
  headlineLarge: {
    fontFamily,
    fontSize: "32px",
    lineHeight: "40px",
    fontWeight: 400,
    letterSpacing: "0px",
  },
  headlineMedium: {
    fontFamily,
    fontSize: "28px",
    lineHeight: "36px",
    fontWeight: 400,
    letterSpacing: "0px",
  },
  headlineSmall: {
    fontFamily,
    fontSize: "24px",
    lineHeight: "32px",
    fontWeight: 400,
    letterSpacing: "0px",
  },
  titleLarge: {
    fontFamily,
    fontSize: "22px",
    lineHeight: "28px",
    fontWeight: 400,
    letterSpacing: "0px",
  },
  titleMedium: {
    fontFamily,
    fontSize: "16px",
    lineHeight: "24px",
    fontWeight: 500,
    letterSpacing: "0.15px",
  },
  titleSmall: {
    fontFamily,
    fontSize: "14px",
    lineHeight: "20px",
    fontWeight: 500,
    letterSpacing: "0.1px",
  },
  bodyLarge: {
    fontFamily,
    fontSize: "16px",
    lineHeight: "24px",
    fontWeight: 400,
    letterSpacing: "0.5px",
  },
  bodyMedium: {
    fontFamily,
    fontSize: "14px",
    lineHeight: "20px",
    fontWeight: 400,
    letterSpacing: "0.25px",
  },
  bodySmall: {
    fontFamily,
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: 400,
    letterSpacing: "0.4px",
  },
  labelLarge: {
    fontFamily,
    fontSize: "14px",
    lineHeight: "20px",
    fontWeight: 500,
    letterSpacing: "0.1px",
  },
  labelMedium: {
    fontFamily,
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: 500,
    letterSpacing: "0.5px",
  },
  labelSmall: {
    fontFamily,
    fontSize: "11px",
    lineHeight: "16px",
    fontWeight: 500,
    letterSpacing: "0.5px",
  },
} as const;

const paletteFromTokens = {
  primary: {
    main: "var(--md-sys-color-primary)",
    contrastText: "var(--md-sys-color-on-primary)",
  },
  secondary: {
    main: "var(--md-sys-color-secondary)",
    contrastText: "var(--md-sys-color-on-secondary)",
  },
  error: {
    main: "var(--md-sys-color-error)",
    contrastText: "var(--md-sys-color-on-error)",
  },
  background: {
    default: "var(--md-sys-color-surface)",
    paper: "var(--md-sys-color-surface-container-low)",
  },
  text: {
    primary: "var(--md-sys-color-on-surface)",
    secondary: "var(--md-sys-color-on-surface-variant)",
  },
  divider: "var(--md-sys-color-outline-variant)",
};

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "data",
    nativeColor: true,
  },
  defaultColorScheme: "light",
  colorSchemes: {
    light: { palette: paletteFromTokens },
    dark: { palette: paletteFromTokens },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 840,
      lg: 1240,
      xl: 1600,
    },
  },
  typography: {
    fontFamily,
    h1: type.displayLarge,
    h2: type.headlineLarge,
    h3: type.headlineMedium,
    h4: type.headlineSmall,
    h5: type.titleLarge,
    h6: type.titleMedium,
    subtitle1: type.titleMedium,
    subtitle2: type.titleSmall,
    body1: type.bodyLarge,
    body2: type.bodyMedium,
    caption: type.bodySmall,
    overline: {
      ...type.labelSmall,
      textTransform: "none",
    },
    button: {
      ...type.labelLarge,
      textTransform: "none",
    },
    ...type,
  },
  shape: {
    borderRadius: 12,
  },
  transitions: {
    easing: {
      easeInOut: "cubic-bezier(0.2, 0, 0, 1)",
      easeOut: "cubic-bezier(0.2, 0, 0, 1)",
      easeIn: "cubic-bezier(0.2, 0, 0, 1)",
      sharp: "cubic-bezier(0.2, 0, 0, 1)",
    },
    duration: {
      shortest: 200,
      shorter: 200,
      short: 250,
      standard: 300,
      complex: 400,
      enteringScreen: 300,
      leavingScreen: 200,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: "smooth",
          scrollPaddingTop: 88,
        },
        body: {
          backgroundColor: "var(--md-sys-color-surface)",
          color: "var(--md-sys-color-on-surface)",
          fontFamily,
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
          borderRadius: "var(--md-sys-shape-full)",
          paddingLeft: 24,
          paddingRight: 24,
          textTransform: "none",
          ...type.labelLarge,
          boxShadow: "none",
          "& .MuiButton-startIcon": {
            marginLeft: 0,
            marginRight: 8,
          },
          "& .MuiButton-endIcon": {
            marginLeft: 8,
            marginRight: 0,
          },
        },
        contained: {
          backgroundColor: "var(--md-sys-color-primary)",
          color: "var(--md-sys-color-on-primary)",
          "&:hover": {
            backgroundColor:
              "color-mix(in srgb, var(--md-sys-color-primary) 92%, var(--md-sys-color-on-primary))",
            boxShadow: "none",
          },
        },
        outlined: {
          borderWidth: 1,
          borderColor: "var(--md-sys-color-outline)",
          color: "var(--md-sys-color-primary)",
          backgroundColor: "transparent",
          "&:hover": {
            borderWidth: 1,
            backgroundColor:
              "color-mix(in srgb, var(--md-sys-color-primary) 8%, transparent)",
          },
        },
        text: {
          color: "var(--md-sys-color-primary)",
          "&:hover": {
            backgroundColor:
              "color-mix(in srgb, var(--md-sys-color-primary) 8%, transparent)",
          },
        },
      },
      variants: [
        {
          props: { variant: "tonal" },
          style: {
            backgroundColor: "var(--md-sys-color-secondary-container)",
            color: "var(--md-sys-color-on-secondary-container)",
            "&:hover": {
              backgroundColor:
                "color-mix(in srgb, var(--md-sys-color-secondary-container) 92%, var(--md-sys-color-on-secondary-container))",
            },
          },
        },
      ],
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          width: 48,
          height: 48,
          borderRadius: "var(--md-sys-shape-full)",
          color: "var(--md-sys-color-on-surface-variant)",
          "&:hover": {
            backgroundColor:
              "color-mix(in srgb, var(--md-sys-color-on-surface) 8%, transparent)",
          },
        },
      },
    },
    MuiFab: {
      defaultProps: {
        color: "primary",
      },
      styleOverrides: {
        root: {
          borderRadius: "var(--md-sys-shape-full)",
          boxShadow: "none",
          backgroundColor: "var(--md-sys-color-primary-container)",
          color: "var(--md-sys-color-on-primary-container)",
          textTransform: "none",
          ...type.labelLarge,
          "&:hover": {
            boxShadow: "none",
            backgroundColor:
              "color-mix(in srgb, var(--md-sys-color-primary-container) 92%, var(--md-sys-color-on-primary-container))",
          },
        },
        extended: {
          borderRadius: "var(--md-sys-shape-full)",
          height: 56,
          paddingLeft: 16,
          paddingRight: 20,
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
            borderRadius: "var(--md-sys-shape-xs)",
            backgroundColor: "transparent",
            "& fieldset": {
              borderColor: "var(--md-sys-color-outline)",
            },
            "&:hover fieldset": {
              borderColor: "var(--md-sys-color-on-surface)",
            },
            "&.Mui-focused fieldset": {
              borderColor: "var(--md-sys-color-primary)",
              borderWidth: 2,
            },
          },
          "& .MuiFilledInput-root": {
            minHeight: 56,
            borderRadius: "var(--md-sys-shape-xs) var(--md-sys-shape-xs) 0 0",
            backgroundColor: "var(--md-sys-color-surface-container-highest)",
            "&:before": {
              borderBottomColor: "var(--md-sys-color-on-surface-variant)",
            },
            "&:after": {
              borderBottomColor: "var(--md-sys-color-primary)",
            },
            "&:hover": {
              backgroundColor: "var(--md-sys-color-surface-container-highest)",
            },
          },
          "& .MuiInputLabel-root": {
            color: "var(--md-sys-color-on-surface-variant)",
          },
          "& .MuiInputLabel-root.Mui-focused": {
            color: "var(--md-sys-color-primary)",
          },
          "& .MuiFormHelperText-root": {
            marginTop: 4,
            marginLeft: 16,
            marginRight: 16,
            ...type.bodySmall,
            color: "var(--md-sys-color-on-surface-variant)",
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          height: 32,
          borderRadius: "var(--md-sys-shape-full)",
          ...type.labelLarge,
          borderColor: "var(--md-sys-color-outline-variant)",
        },
        filled: {
          backgroundColor: "var(--md-sys-color-secondary-container)",
          color: "var(--md-sys-color-on-secondary-container)",
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          minWidth: 280,
          maxWidth: 560,
          borderRadius: "var(--md-sys-shape-xl)",
          padding: 24,
          backgroundColor: "var(--md-sys-color-surface-container-high)",
          backgroundImage: "none",
          boxShadow: "none",
          border: "1px solid var(--md-sys-color-outline-variant)",
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "var(--md-sys-color-surface-container-low)",
          backgroundImage: "none",
          borderRight: "1px solid var(--md-sys-color-outline-variant)",
          boxShadow: "none",
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: "var(--md-sys-shape-md)",
          backgroundColor: "var(--md-sys-color-surface-container)",
          backgroundImage: "none",
          boxShadow: "none",
          border: "1px solid var(--md-sys-color-outline-variant)",
        },
      },
    },
    MuiCard: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          borderRadius: "var(--md-sys-shape-xl)",
          backgroundColor: "var(--md-sys-color-surface-container-low)",
          backgroundImage: "none",
          boxShadow: "none",
          border: "1px solid var(--md-sys-color-outline-variant)",
        },
      },
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
        color: "inherit",
      },
      styleOverrides: {
        root: {
          backgroundColor: "var(--md-sys-color-surface)",
          color: "var(--md-sys-color-on-surface)",
          backgroundImage: "none",
          boxShadow: "none",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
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
      styleOverrides: {
        root: {
          color: "var(--md-sys-color-primary)",
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: "var(--md-sys-shape-md)",
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: "var(--md-sys-shape-full)",
          backgroundColor: "var(--md-sys-color-surface-container-highest)",
        },
        bar: {
          borderRadius: "var(--md-sys-shape-full)",
        },
      },
    },
  },
});

export default theme;
