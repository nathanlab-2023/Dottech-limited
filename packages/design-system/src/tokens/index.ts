// Brand design tokens: Deep Charcoal / Dot Teal / Electric Green, per the Dot Tech brand guideline.
export const colors = {
  charcoal: "#171919",
  teal: "#04BA78",
  green: "#05E8A3",
  grey: "#EDEDED",
  white: "#FFFFFF",
  ink: "#111313",
} as const;

// 55/30/15 visual principle: dominant / secondary / accent proportions.
export const visualPrinciple = {
  dominant: colors.charcoal,
  secondary: colors.white,
  accent: colors.green,
} as const;

export const radius = {
  sm: "12px",
  md: "18px",
  lg: "24px",
  xl: "32px",
} as const;

export const easing = {
  dot: "cubic-bezier(0.2, 0.8, 0.2, 1)",
} as const;
