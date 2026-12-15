import { AreaForScroll } from "@pcx.agency/design-system/components/scroll-area";
import { measuresForScroll as measures } from "@pcx.agency/design-system/measures/scroll-area";

import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { ChangesForScroll } from "./scroll-area-changes";
import { changesForScroll, wordsForScroll } from "./scroll-area-data";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Bar", detail: `${measures.bar.width}px` },
  { term: "Thumb", detail: `${measures.thumb.width}px` },
  { term: "Motion", detail: `${measures.motion}ms` },
];

// The figure holds a list of changes in an area of fixed height, which scrolls: the same area
// as the sections below, alive on its guides.
export const OpeningForScroll = function OpeningForScroll() {
  return (
    <Opening
      title="Scroll area"
      lead="Content that is taller or wider than its room scrolls inside itself. Its bar is a quiet line that takes the ink under the pointer, and it never hides while there is more to read."
      facts={facts}
      figure={
        <PartFigure
          caption="Recent changes in a window that scrolls"
          size="h-80"
          phoneSize="max-phone:h-72">
          <AreaForScroll
            label={wordsForScroll.figureLabel}
            className="h-52 w-md max-w-full max-phone:h-46">
            <ChangesForScroll changes={changesForScroll} />
          </AreaForScroll>
        </PartFigure>
      }
    />
  );
};
