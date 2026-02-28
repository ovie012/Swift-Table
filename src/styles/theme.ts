/**
 * Styled-components theme tokens.
 * Used for themed wrappers only -- Tailwind handles most styling.
 */

export const theme = {
  colors: {
    primary: "hsl(48, 96%, 53%)",
    primaryForeground: "hsl(220, 20%, 14%)",
    background: "hsl(48, 20%, 97%)",
    foreground: "hsl(220, 20%, 14%)",
    tableHeaderBg: "hsl(220, 16%, 18%)",
    tableHeaderFg: "hsl(48, 20%, 97%)",
    border: "hsl(220, 14%, 88%)",
    muted: "hsl(220, 14%, 95%)",
    mutedForeground: "hsl(220, 10%, 46%)",
  },
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.5rem",
  },
  borderRadius: "0.375rem",
} as const;

export type Theme = typeof theme;
