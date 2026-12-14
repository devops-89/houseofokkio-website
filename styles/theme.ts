"use client";

import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#F4F1EA",
      contrastText: "#070707",
    },
    secondary: {
      main: "#C8B08A",
      contrastText: "#070707",
    },
    background: {
      default: "#070707",
      paper: "#111111",
    },
    text: {
      primary: "#F4F1EA",
      secondary: "#9A958E",
    },
    divider: "rgba(244, 241, 234, 0.12)",
  },
  typography: {
    fontFamily: "var(--font-sans), -apple-system, BlinkMacSystemFont, sans-serif",
    h1: {
      fontFamily: "var(--font-serif), Georgia, serif",
      fontWeight: 400,
      letterSpacing: "-0.02em",
      lineHeight: 0.95,
    },
    h2: {
      fontFamily: "var(--font-serif), Georgia, serif",
      fontWeight: 400,
      letterSpacing: "-0.015em",
      lineHeight: 1.05,
    },
    h3: {
      fontFamily: "var(--font-serif), Georgia, serif",
      fontWeight: 400,
      letterSpacing: "-0.01em",
    },
    overline: {
      letterSpacing: "0.22em",
      fontWeight: 500,
      fontSize: "0.72rem",
    },
    button: {
      letterSpacing: "0.14em",
      fontWeight: 500,
      textTransform: "uppercase",
    },
  },
  shape: {
    borderRadius: 0,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          padding: "12px 28px",
          fontSize: "0.75rem",
          transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
        },
        outlined: {
          borderColor: "rgba(244, 241, 234, 0.3)",
          "&:hover": {
            borderColor: "#F4F1EA",
            backgroundColor: "rgba(244, 241, 234, 0.06)",
          },
        },
        contained: {
          backgroundColor: "#F4F1EA",
          color: "#070707",
          "&:hover": {
            backgroundColor: "#C8B08A",
          },
        },
      },
    },
  },
});
