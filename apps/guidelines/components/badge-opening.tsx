import { Badge } from "@pcx-agency/design-system/components/badge";
import { Fragment } from "react";

import { badgeColors, badgeLooks, badgeSizes } from "./badge-data";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const heights = badgeSizes.map((size) => size.height);

const facts = [
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  {
    term: "Heights",
    detail: `${Math.min(...heights)} to ${Math.max(...heights)}px`,
  },
  { term: "Colors", detail: inWords(badgeColors.length) },
  { term: "Looks", detail: inWords(badgeLooks.length) },
  { term: "Sizes", detail: inWords(badgeSizes.length) },
];

export const BadgeOpening = function BadgeOpening() {
  return (
    <Opening
      title="Badge"
      lead={
        <Fragment>
          A small label for a state or a kind, in{" "}
          {inWords(badgeLooks.length).toLowerCase()} looks and{" "}
          {inWords(badgeColors.length).toLowerCase()} colors. It starts from
          ShadCN, and takes its colors, its type and its corners from{" "}
          <Highlight>the tokens</Highlight>.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The three looks on their guides">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Badge size="large" point>
              In review
            </Badge>
            <Badge size="large" color="electric-blue" variant="soft">
              Published
            </Badge>
            <Badge size="large" color="digital-pink" variant="solid">
              New
            </Badge>
          </div>
        </PartFigure>
      }
    />
  );
};
