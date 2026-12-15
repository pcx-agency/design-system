import { color } from "@pcx.agency/design-system/color";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { themeStorageKey } from "../components/theme";
import { websiteAddress } from "../components/website-address";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PCX brand guidelines",
    template: "%s: PCX brand guidelines",
  },
  description:
    "The brand guidelines and the design system of PCX: the brand core, the logo, color, type, layout, the parts and the rules a project builds with.",
  ...(websiteAddress === undefined
    ? {}
    : { metadataBase: new URL(websiteAddress) }),
  openGraph: { siteName: "PCX brand guidelines", type: "website" },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
};

// Runs before the first paint, so a remembered light theme never flashes dark.
const themeScript = `(function applyTheme() {
  try {
    var theme = window.localStorage.getItem(${JSON.stringify(themeStorageKey)});
    if (${JSON.stringify(color.themes)}.includes(theme)) {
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
