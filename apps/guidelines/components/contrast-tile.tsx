import type { color } from "@pcx.agency/design-system/color";
import { Badge } from "@pcx.agency/design-system/components/badge";
import type { ReactNode } from "react";

export type ContrastPair = (typeof color.pairs.groups)[number]["pairs"][number];

const aspects = { "5/4": "aspect-[5/4]", "5/2": "aspect-[5/2]" } as const;

type PropsForContrastTile = {
  // The pair the tile shows: its ground, its words and the level it reaches.
  pair?: ContrastPair;
  // The shape of the tile, taller on the Color page and wider where it stands beside a status.
  aspect?: keyof typeof aspects;
  // The classes of the ground and the words, for a tile that is not drawn from a pair.
  className?: string;
  // The large letters. A pair shows "Aa".
  children?: ReactNode;
};

// A field of its ground with large letters of its words, and the level a pair reaches in a
// badge at its corner. The Color page, the Status colors and the Contrast section of the
// Accessibility page all show their fields this way.
export const ContrastTile = function ContrastTile({
  pair,
  aspect = "5/4",
  className = "",
  children = "Aa",
}: PropsForContrastTile) {
  return (
    <div
      className={`relative flex ${aspects[aspect]} items-end rounded-field px-[18px] py-3.5 text-[56px] leading-none font-semi-bold tracking-[-0.04em] inner-ring max-tablet:text-[44px] max-phone:text-[40px] ${className}`}
      style={
        pair === undefined
          ? undefined
          : { backgroundColor: pair.ground.css, color: pair.text.css }
      }>
      {pair === undefined ? null : (
        <Badge
          variant="outline"
          color="ink"
          className="absolute top-4 right-4 [--badge-ink:currentColor]">
          {pair.level}
        </Badge>
      )}
      <span aria-hidden={pair === undefined ? undefined : "true"}>
        {children}
      </span>
    </div>
  );
};
