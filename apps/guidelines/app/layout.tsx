import { color } from "@pcx-agency/design-system/color";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { themeStorageKey } from "../components/theme";

import "./globals.css";

export const metadata: Metadata = {
  title: "PCX brand guidelines",
  icons: { icon: "data:," },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
};

// Runs before the first paint, so a remembered light theme never flashes dark.
const themeScript = `(function applyTheme() {
  try {
    var theme = window.localStorage.getItem(${JSON.stringify(themeStorageKey)});
    if (${JSON.stringify(color.themes)}.indexOf(theme) !== -1) {
      document.documentElement.dataset.theme = theme;
    }
  } catch (error) {}
})();`;

type RootLayoutProps = { children: ReactNode };

const RootLayout = function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link
          rel="preload"
          href="/fonts/gilroy/gilroy-semi-bold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
      </head>
      <body id="top">{children}</body>
    </html>
  );
};

export default RootLayout;
