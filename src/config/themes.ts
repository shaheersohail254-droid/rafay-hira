export type ThemePresetId =
  | "ivory-gold"
  | "emerald-gold"
  | "blush-gold"
  | "maroon-gold"
  | "midnight-gold";

export interface ThemeTokens {
  id: ThemePresetId;
  name: string;
  isDark: boolean;
  bg: string;
  bg2: string;
  surface: string;
  primary: string;
  accent: string;
  gold: string;
  goldLight: string;
  goldDark: string;
  ink: string;
  muted: string;
  nightBg: string;
  nightBg2: string;
  nightInk: string;
  petal1: string;
  petal2: string;
  backdrop: string;
  themeColor: string;
}

export const THEME_PRESETS: Record<ThemePresetId, ThemeTokens> = {
  "ivory-gold": {
    id: "ivory-gold",
    name: "Ivory, White & Beige",
    isDark: false,
    bg: "#FBF8F3",
    bg2: "#EFE6D8",
    surface: "#FFFFFF",
    primary: "#7E6440",
    accent: "#E8DEC9",
    gold: "#B3935B",
    goldLight: "#EADEC5",
    goldDark: "#6E5227",
    ink: "#2E2216",
    muted: "#4A3B28",
    nightBg: "#191621",
    nightBg2: "#221C28",
    nightInk: "#FAF6EE",
    petal1: "#F9EBEE",
    petal2: "#FFFFFF",
    backdrop: "#EAE0D0",
    themeColor: "#FBF8F3",
  },
  "emerald-gold": {
    id: "emerald-gold",
    name: "Royal Emerald & Gold",
    isDark: true,
    bg: "#0D221B",
    bg2: "#143026",
    surface: "#18382C",
    primary: "#E6CD92",
    accent: "#D9A3A8",
    gold: "#C8A45D",
    goldLight: "#F0DA9E",
    goldDark: "#937035",
    ink: "#F7F1E3",
    muted: "#CFC3AC",
    nightBg: "#07140F",
    nightBg2: "#0D221B",
    nightInk: "#FAF3E4",
    petal1: "#E6CD92",
    petal2: "#E7B4B8",
    backdrop: "#081712",
    themeColor: "#0D221B",
  },
  "blush-gold": {
    id: "blush-gold",
    name: "Blush Rose & Gold",
    isDark: false,
    bg: "#FDF6F5",
    bg2: "#F6E8E5",
    surface: "#FFFCFB",
    primary: "#8F6441",
    accent: "#DF9CA4",
    gold: "#B88B4A",
    goldLight: "#E8CA94",
    goldDark: "#865F2D",
    ink: "#3D2B2B",
    muted: "#6F5656",
    nightBg: "#24161B",
    nightBg2: "#332027",
    nightInk: "#FDF6F5",
    petal1: "#DF9CA4",
    petal2: "#F4D6D9",
    backdrop: "#F0DDDA",
    themeColor: "#FDF6F5",
  },
  "maroon-gold": {
    id: "maroon-gold",
    name: "Mughal Maroon & Gold",
    isDark: true,
    bg: "#260E14",
    bg2: "#35151D",
    surface: "#3F1B24",
    primary: "#E7CC8E",
    accent: "#E6A9B0",
    gold: "#C9A259",
    goldLight: "#F1DA9E",
    goldDark: "#926D30",
    ink: "#FAF3EA",
    muted: "#D8C6BC",
    nightBg: "#17070B",
    nightBg2: "#260E14",
    nightInk: "#FAF3EA",
    petal1: "#E6A9B0",
    petal2: "#E7CC8E",
    backdrop: "#19080C",
    themeColor: "#260E14",
  },
  "midnight-gold": {
    id: "midnight-gold",
    name: "Midnight Sapphire & Gold",
    isDark: true,
    bg: "#0C1220",
    bg2: "#131C30",
    surface: "#18233B",
    primary: "#E6CD92",
    accent: "#D3A9B4",
    gold: "#C59F57",
    goldLight: "#EFE0A8",
    goldDark: "#8E6C2E",
    ink: "#F5F1E8",
    muted: "#BFC7D6",
    nightBg: "#060A13",
    nightBg2: "#0E1628",
    nightInk: "#F5F1E8",
    petal1: "#EFE0A8",
    petal2: "#D3A9B4",
    backdrop: "#070B14",
    themeColor: "#0C1220",
  },
};

export function getThemeCssVars(preset: ThemePresetId): Record<string, string> {
  const t = THEME_PRESETS[preset] ?? THEME_PRESETS["ivory-gold"];
  return {
    "--bg": t.bg,
    "--bg-2": t.bg2,
    "--surface": t.surface,
    "--primary": t.primary,
    "--accent": t.accent,
    "--gold": t.gold,
    "--gold-light": t.goldLight,
    "--gold-dark": t.goldDark,
    "--ink": t.ink,
    "--muted": t.muted,
    "--night-bg": t.nightBg,
    "--night-bg-2": t.nightBg2,
    "--night-ink": t.nightInk,
    "--petal-1": t.petal1,
    "--petal-2": t.petal2,
    "--backdrop": t.backdrop,
  };
}
