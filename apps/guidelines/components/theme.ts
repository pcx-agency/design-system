import { color } from "@pcx-agency/design-system/color";

export type Theme = (typeof color.themes)[number];

// Where the chosen theme is remembered between visits.
export const themeStorageKey = "pcx-guidelines-theme";

export const isTheme = function isTheme(value: unknown): value is Theme {
  return color.themes.some((theme) => theme === value);
};
