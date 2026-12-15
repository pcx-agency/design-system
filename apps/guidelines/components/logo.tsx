import { color } from "@pcx.agency/design-system/color";
import { constructLogo, logoMeasures } from "@pcx.agency/design-system/logo";
import type { CSSProperties } from "react";

const { logo } = color;

// The construction of the mark: its bars, the levels of its edges, and the circles its curves
// follow.
export const construction = constructLogo();

// One bar of the mark, in the units of the logo: the thickness of the brace and of the bracket.
export const { bar } = construction;

// The heights of the mark on a page of these guidelines, in pixels: in the top bar, and in the
// foot.
export const heights = { topBar: 22, foot: 16 } as const;

// The margin under a mark that stands in a line with other things, for a height of the mark in
// pixels. It is the rise of the point, so the middle of the line runs through the gap of the
// mark, and the point rises over the line.
export const marginInLine = function marginInLine(height: number) {
  return `calc(${height}px * ${logoMeasures.lineMargin} / ${logo.height / bar})`;
};

type LogoProps = {
  // The accessible name. Without one, the logo is hidden from assistive technology.
  label?: string;
  className?: string;
  // The height of the mark in pixels, where it stands in a line with other things, such as
  // the links of a bar. The mark then keeps its margin under it.
  heightInLine?: number;
};

// The PCX logo: flat, in one color, the current text color.
export const Logo = function Logo({
  label,
  className,
  heightInLine,
}: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={logo.viewBox}
      className={`block w-auto fill-current ${className ?? ""}`}
      style={
        heightInLine === undefined
          ? undefined
          : {
              height: `${heightInLine}px`,
              marginBottom: marginInLine(heightInLine),
            }
      }
      {...(label
        ? { "role": "img", "aria-label": label }
        : { "aria-hidden": true })}>
      <path d={logo.path} />
    </svg>
  );
};

// Room around the mark for its guides, and the size of a point, in the units of the logo.
const space = bar * 1.2;
const pointRadius = bar * 0.12;

const corners = [
  [logo.left, logo.top],
  [logo.left + logo.width, logo.top],
  [logo.left, logo.top + logo.height],
  [logo.left + logo.width, logo.top + logo.height],
] as const;

// The guides sit on the edges of the mark, measured from the edges of the figure.
const guideStyle = {
  "--guide-block": `${(space / (logo.height + space * 2)) * 100}%`,
  "--guide-inline": `${(space / (logo.width + space * 2)) * 100}%`,
} as CSSProperties;

type FlatProps = {
  // The width of the drawing, as classes, for a page that shows the mark larger.
  width?: string;
};

// The mark, flat, in one color, inside its dashed guides, with a point where each pair of guides
// meets.
export const FlatMark = function FlatMark({
  width = "w-[min(100%,480px)] max-tablet:w-[min(100%,380px)]",
}: FlatProps) {
  return (
    <div className={`guides ${width}`} style={guideStyle}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`${logo.left - space} ${logo.top - space} ${logo.width + space * 2} ${logo.height + space * 2}`}
        className="block h-auto w-full"
        aria-hidden="true">
        <path d={logo.path} className="fill-ink" />
        {corners.map(([x, y]) => (
          <circle
            key={`${x} ${y}`}
            cx={x}
            cy={y}
            r={pointRadius}
            className="fill-ground stroke-frame-ink stroke-[1.5px] [vector-effect:non-scaling-stroke]"
          />
        ))}
      </svg>
    </div>
  );
};
