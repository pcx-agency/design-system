import { ImageResponse } from "next/og";

import { LogoIcon, iconSizes } from "../components/logo-icon";

// The icon of a tab: the icon of the brand with its corners rounded, drawn into a picture when
// the website is built.
export const size = { width: iconSizes.favicon, height: iconSizes.favicon };
export const contentType = "image/png";

const Icon = function Icon() {
  return new ImageResponse(
    <LogoIcon size={iconSizes.favicon} isRounded />,
    size,
  );
};

export default Icon;
