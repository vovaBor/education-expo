export type ThemeType = "light" | "dark";

export interface ThemeOption {
  readonly key: ThemeType;
  readonly label: string;
  readonly icon: string;
  readonly description: string;
}

export interface ThemeToggleButtonProps {
  readonly option: ThemeOption;
  readonly isSelected: boolean;
  readonly onPress: (theme: ThemeType) => void;
} 