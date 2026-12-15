import { color as colorData } from "@pcx.agency/design-system/color";
import type { ComponentProps } from "react";

// The sample project has no photographs. Where an example needs a picture, it shows a quiet
// card in one brand color in its place: a hairline in the ink of the color around a field of
// that ink at 10 percent, as the tile of the Item and the Avatar draw theirs. It reads as a
// picture, and never as a gray box that stands for content, and it stays quiet beside the
// words of the page, which a field of solid color did not. This file is the one place that
// draws it, so every page shows the same pictures. Innovation Yellow is left out, because
// yellow stays rare.
const tints = {
  "deep-tech-purple":
    "border-deep-tech-purple-ink bg-deep-tech-purple-ink/quiet text-deep-tech-purple-ink",
  "electric-blue":
    "border-electric-blue-ink bg-electric-blue-ink/quiet text-electric-blue-ink",
  "digital-pink":
    "border-digital-pink-ink bg-digital-pink-ink/quiet text-digital-pink-ink",
} as const;

export type CoverColor = keyof typeof tints;

// The colors in the order a list of pictures takes them, so two neighbors never share one.
export const coverColors = Object.keys(tints) as CoverColor[];

// The color of the picture at a place in a list, which starts again after the last color.
export const coverColorAt = function coverColorAt(index: number): CoverColor {
  return coverColors[index % coverColors.length] ?? "deep-tech-purple";
};

export type PropsForCover = Omit<ComponentProps<"div">, "color"> & {
  color: CoverColor;
  // False for a picture that stands inside a frame of its own, such as the window of a scroll
  // area: there the field of color alone says it is a picture, and no card stands in a card.
  hasLine?: boolean;
};

// A picture as a quiet card in one brand color, which fills the box it stands in. It takes the
// corner of that box, with its continuous shape, so its line follows the edge the box cuts.
// What stands inside it, such as a name in thick type, takes the ink of the color, which is
// held to AA against the ground in both themes. A cover that says nothing is decoration, so a
// caller hides it from a screen reader, and a cover that stands for a picture with a meaning
// takes `role="img"` and a name.
export const Cover = function Cover({
  color,
  hasLine = true,
  className,
  ...props
}: PropsForCover) {
  return (
    <div
      data-slot="cover"
      className={`size-full rounded-[inherit] [corner-shape:inherit] ${hasLine ? "border" : ""} ${tints[color]} ${className ?? ""}`}
      {...props}
    />
  );
};

// How strong the color of a picture is where a browser loads it as a file, as a share of one.
const sourceStrength = 0.2;

// The same picture as a file a browser loads, for a part that takes the address of a picture,
// such as the Avatar: a square in a tint of the brand color, drawn as an SVG that stands in the
// address itself, so no file is fetched and none can fail. The tint lets the field of the part
// through, and the part draws the line around it in the same color.
export const coverSource = function coverSource(fill: CoverColor): string {
  const brand = colorData.brands.find((entry) => entry.key === fill);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><rect width="8" height="8" fill="${brand?.code ?? ""}" fill-opacity="${sourceStrength}"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};
