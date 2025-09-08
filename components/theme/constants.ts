import type { ThemeOption } from "./types";

export const THEME_OPTIONS: readonly ThemeOption[] = [
  {
    key: "light",
    label: "Light",
    icon: "sunny",
    description: "Clean and bright interface",
  },
  {
    key: "dark",
    label: "Dark",
    icon: "moon",
    description: "Easy on the eyes",
  },
] as const;

export const THEME_CONFIG = {
  rippleColor: "#AB8BFF20",
  iconSize: 20,
  checkmarkSize: 16,
} as const; 