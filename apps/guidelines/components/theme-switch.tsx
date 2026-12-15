"use client";

import { color } from "@pcx.agency/design-system/color";
import { useSyncExternalStore } from "react";

import { isTheme, themeStorageKey } from "./theme";
import type { Theme } from "./theme";

const [defaultTheme] = color.themes;

const subscribe = function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
};

const currentTheme = function currentTheme(): Theme {
  const { theme } = document.documentElement.dataset;
  return isTheme(theme) ? theme : defaultTheme;
};

const serverTheme = function serverTheme(): Theme {
  return defaultTheme;
};

const chooseTheme = function chooseTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    window.localStorage.setItem(themeStorageKey, theme);
  } catch {
    // The choice still holds for this visit.
  }
};

const names: Record<Theme, string> = { dark: "Dark", light: "Light" };

// On a touch screen each button takes a press 44 pixels high, as the parts do.
// The pressed look comes from the theme on the page, so it is right before the script runs.
const activeLook: Record<Theme, string> = {
  dark: "dark:bg-ink dark:text-ground dark:hover:text-ground",
  light: "light:bg-ink light:text-ground light:hover:text-ground",
};

export const ThemeSwitch = function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribe, currentTheme, serverTheme);
  return (
    <div
      className="inline-flex gap-0.5 rounded-pill border border-strong-line p-0.5 max-broad:ml-auto"
      role="group"
      aria-label="Themes">
      {color.themes.map((choice) => (
        <button
          key={choice}
          type="button"
          aria-pressed={theme === choice}
          onClick={() => chooseTheme(choice)}
          className={`relative rounded-pill px-3 py-1 text-label/4.5 font-semi-bold tracking-normal whitespace-nowrap text-muted-ink transition-colors duration-motion hover:text-ink max-phone:px-2 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:top-1/2 pointer-coarse:after:min-h-11 pointer-coarse:after:-translate-y-1/2 ${activeLook[choice]}`}>
          {names[choice]}
        </button>
      ))}
    </div>
  );
};
