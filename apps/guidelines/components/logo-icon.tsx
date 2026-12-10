import { color } from "@pcx-agency/design-system/color";
import { layout } from "@pcx-agency/design-system/layout";
import { logoMeasures } from "@pcx-agency/design-system/logo";

import { bar } from "./logo";

const { logo, neutral } = color;

// The colors of the icon, as codes: the icon is also drawn into a picture file, where no
// style sheet reaches. The square is Deep Tech Purple, and the mark is the lightest neutral.
const square =
  color.brands.find((brand) => brand.key === "deep-tech-purple")?.code ?? "";
const light = neutral.shades[0]?.hex ?? "";

// The square is as wide as the mark with its room at each side, and the mark stands in its
// middle.
const room = bar * logoMeasures.iconRoom;
const side = logo.width + room * 2;
const down = (side - logo.height) / 2;

// The shares of the side that the room and the mark take, for a page that draws the icon with
// its measures.
export const iconShares = {
  room: room / side,
  mark: logo.width / side,
  top: down / side,
} as const;

// The sizes of the icon, in pixels: the icon as a browser draws it in a tab, its file for a
// tab, and its file for a home screen. The file of a tab is twice the size of the tab icon,
// for a sharp screen. A phone draws the icon of a home screen a third of the size of its file.
export const iconSizes = { tab: 16, favicon: 32, appIcon: 180 } as const;

// How many times its size these pages draw the icon of a tab.
export const scaleInTab = 4;

// The corner of the icon of a tab is the corner of a control of the design system, on the
// icon drawn at that scale. The file of the icon takes the same share of its side.
const control = layout.radii.find((radius) => radius.key === "control");
const corner = (control?.pixels ?? 0) / (iconSizes.tab * scaleInTab);

type LogoIconProps = {
  // The width and the height of the drawing, in pixels.
  size: number;
  // A picture file has no class to round it, so the icon rounds its own corners there.
  isRounded?: boolean;
};

// The icon of the brand: the whole mark, light, on a square of Deep Tech Purple. The website
// draws its favicon and its app icon from it, and the Logo page shows it.
export const LogoIcon = function LogoIcon({
  size,
  isRounded = false,
}: LogoIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${side} ${side}`}
      width={size}
      height={size}>
      <rect
        width={side}
        height={side}
        rx={isRounded ? side * corner : 0}
        fill={square}
      />
      <path
        d={logo.path}
        fill={light}
        transform={`translate(${room - logo.left} ${down - logo.top})`}
      />
    </svg>
  );
};
