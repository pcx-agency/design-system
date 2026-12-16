import { Button } from "@pcx.agency/design-system/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyMedia,
  EmptyTitle,
} from "@pcx.agency/design-system/components/empty";
import { IconSearch } from "@pcx.agency/design-system/components/icons";
import { emptyMeasures as measures } from "@pcx.agency/design-system/measures/empty";
import { Fragment } from "react";

import { filterWords } from "./empty-data";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const { parts, room, words, tile } = measures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "None" },
  { term: "Room", detail: `${room.vertical}px` },
  { term: "Words", detail: `${words}px` },
  { term: "Tile", detail: `${tile}px` },
];

// The figure holds the place that a search leaves empty, with all its pieces. The guides of the
// stage stand where its room would, so it takes none of its own and fits the stage of every
// other page.
export const EmptyOpening = function EmptyOpening() {
  return (
    <Opening
      title="Empty"
      lead={
        <Fragment>
          A place that has <Highlight>nothing in it yet</Highlight>, or nothing
          after a search. A centered column holds an icon in a tile of a brand
          color, a title, a description and the actions that fill the place.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The place a search leaves empty">
          <Empty className="w-md max-w-full py-0">
            <EmptyMedia>
              <IconSearch />
            </EmptyMedia>
            <EmptyTitle level={2}>{filterWords.empty.title}</EmptyTitle>
            <EmptyDescription>{filterWords.empty.short}</EmptyDescription>
            <EmptyContent>
              <Button variant="outline" size="small">
                {filterWords.empty.action}
              </Button>
            </EmptyContent>
          </Empty>
        </PartFigure>
      }
    />
  );
};
