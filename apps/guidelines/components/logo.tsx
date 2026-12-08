import { color } from "@pcx-agency/design-system/color";
import type { CSSProperties } from "react";

const { logo } = color;

type LogoProps = {
  // The accessible name. Without one, the logo is hidden from assistive technology.
  label?: string;
  className?: string;
};

// The PCX logo: flat, in one color, the current text color.
export const Logo = function Logo({ label, className }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={logo.viewBox}
      className={`block w-auto fill-current ${className ?? ""}`}
      {...(label
        ? { "role": "img", "aria-label": label }
        : { "aria-hidden": true })}>
      <path d={logo.path} />
    </svg>
  );
};

// Room around the mark for its guides, in the units of the logo.
const space = 220;
const pointRadius = 22;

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

// The mark, flat, in one color, inside its dashed guides, with a point where each pair of guides
// meets.
export const FlatMark = function FlatMark() {
  return (
    <div
      className="guides w-[min(100%,480px)] max-tablet:w-[min(100%,380px)]"
      style={guideStyle}>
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
