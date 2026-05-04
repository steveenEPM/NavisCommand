export interface ThemeColors {
  background: string
  foreground: string

  card: string
  cardForeground: string

  popover: string
  popoverForeground: string

  primary: string
  primaryForeground: string

  secondary: string
  secondaryForeground: string

  muted: string
  mutedForeground: string

  accent: string
  accentForeground: string

  destructive: string
  destructiveForeground: string

  border: string
  input: string
  ring: string

  chart: {
    chart1: string
    chart2: string
    chart3: string
    chart4: string
    chart5: string
  }

  sidebar: {
    background: string
    foreground: string
    primary: string
    primaryForeground: string
    accent: string
    accentForeground: string
    border: string
    ring: string
  }
}

export const theme: ThemeColors = {
  background: "#FCFDFC",
  foreground: "#141B1F",

  card: "#FFFFFF",
  cardForeground: "#141B1F",

  popover: "#FFFFFF",
  popoverForeground: "#141B1F",

  primary: "#109379",
  primaryForeground: "#FFFFFF",

  secondary: "#EEF6F5",
  secondaryForeground: "#0D735E",

  muted: "#F0F4F3",
  mutedForeground: "#67777E",

  accent: "#E0F5F1",
  accentForeground: "#0D735E",

  destructive: "#EF4343",
  destructiveForeground: "#FAFAFA",

  border: "#E2E9E7",
  input: "#E2E9E7",
  ring: "#109379",

  chart: {
    chart1: "#109379",
    chart2: "#2EB89C",
    chart3: "#269DD9",
    chart4: "#F4C025",
    chart5: "#E88C30",
  },

  sidebar: {
    background: "#FFFFFF",
    foreground: "#415058",
    primary: "#109379",
    primaryForeground: "#FFFFFF",
    accent: "#ECF9F6",
    accentForeground: "#0D735E",
    border: "#E8EEEC",
    ring: "#109379",
  }
}