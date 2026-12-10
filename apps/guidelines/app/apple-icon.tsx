import { ImageResponse } from "next/og";

import { LogoIcon, iconSizes } from "../components/logo-icon";

// The icon a phone puts on its home screen: the icon of the brand, drawn into a picture when
// the website is built. The file is a full square, because the phone rounds its corners.
export const size = { width: iconSizes.appIcon, height: iconSizes.appIcon };
export const contentType = "image/png";

const AppleIcon = function AppleIcon() {
  return new ImageResponse(<LogoIcon size={iconSizes.appIcon} />, size);
};

export default AppleIcon;
