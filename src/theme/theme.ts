export type AppTheme = {
  isHighContrast: boolean;
  background: string;
  surface: string;
  surfaceMuted: string;
  pressedSurface: string;
  text: string;
  textSecondary: string;
  placeholder: string;
  border: string;
  borderMuted: string;
  primaryBg: string;
  primaryText: string;
  accent: string;
  tabBarBg: string;
  tabActiveBg: string;
  tabActiveText: string;
  tabInactiveText: string;
  undoBg: string;
  undoText: string;
  undoBtnBg: string;
  undoBtnText: string;
  borderWidth: number;
};

export const standardTheme: AppTheme = {
  isHighContrast: false,
  background: "#FFFFFF",
  surface: "#FFFFFF",
  surfaceMuted: "#E5E5E5",
  pressedSurface: "#EFEFEF",
  text: "#111111",
  textSecondary: "#222222",
  placeholder: "#555555",
  border: "#111111",
  borderMuted: "#DDDDDD",
  primaryBg: "#111111",
  primaryText: "#FFFFFF",
  accent: "#111111",
  tabBarBg: "#FFFFFF",
  tabActiveBg: "#111111",
  tabActiveText: "#FFFFFF",
  tabInactiveText: "#111111",
  undoBg: "#111111",
  undoText: "#FFFFFF",
  undoBtnBg: "#FFFFFF",
  undoBtnText: "#111111",
  borderWidth: 2,
};

export const highContrastTheme: AppTheme = {
  isHighContrast: true,
  background: "#000000",
  surface: "#000000",
  surfaceMuted: "#1A1A1A",
  pressedSurface: "#262626",
  text: "#FFFFFF",
  textSecondary: "#FFFFFF",
  placeholder: "#E0E0E0",
  border: "#FFFFFF",
  borderMuted: "#FFFFFF",
  primaryBg: "#FFE600",
  primaryText: "#000000",
  accent: "#FFE600",
  tabBarBg: "#000000",
  tabActiveBg: "#FFE600",
  tabActiveText: "#000000",
  tabInactiveText: "#FFFFFF",
  undoBg: "#FFE600",
  undoText: "#000000",
  undoBtnBg: "#000000",
  undoBtnText: "#FFFFFF",
  borderWidth: 3,
};