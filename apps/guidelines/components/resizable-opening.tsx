import { resizableMeasures as measures } from "@pcx.agency/design-system/measures/resizable";

import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { ResizableFigure } from "./resizable-figure";

const { parts, line, grip, target } = measures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Package", detail: "Resizable Panels" },
  { term: "Line", detail: `${line}px` },
  { term: "Grip", detail: `${grip.thickness} by ${grip.length}px` },
  { term: "Touch", detail: `${target.coarse}px` },
];

export const ResizableOpening = function ResizableOpening() {
  return (
    <Opening
      title="Resizable"
      lead="Panels a person makes wider or narrower by dragging the line between them. The line stays a quiet hairline, and the grip in its middle turns Electric Blue when it is touched."
      facts={facts}
      figure={
        <PartFigure
          caption="Two panels on their guides, ready to drag"
          phoneSize="max-phone:h-72">
          <ResizableFigure />
        </PartFigure>
      }
    />
  );
};
