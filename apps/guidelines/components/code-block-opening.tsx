import { measuresForCodeBlock as measures } from "@pcx.agency/design-system/measures/code-block";
import { Fragment } from "react";

import { CodeSnippet } from "./code-snippet";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { packagePiece } from "./package-code";

// How the toggle takes its props, from the package, counted from where it starts in its file.
// Every line is short, so the figure shows each one whole.
const drawn = packagePiece({
  file: "source/components/toggle.tsx",
  from: "export const Toggle =",
  to: "}: ToggleProps) {",
});

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "None" },
  { term: "Header", detail: `${measures.header}px` },
  { term: "Room", detail: `${measures.padding}px` },
  { term: "Numbers", detail: `${measures.numbers.width}px` },
];

// The figure holds a block of the real code of the package, with its header and its lines
// counted from where they stand in the file, live, on its guides.
export const OpeningForCodeBlock = function OpeningForCodeBlock() {
  return (
    <Opening
      title="Code block"
      lead={
        <Fragment>
          A block of code in <Highlight>the colors of the brand</Highlight>. Its
          code is split into pieces on the server, every piece reaches AA on the
          ground, and a person copies it with one button.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="A file of the package, with its lines counted">
          <CodeSnippet
            className="w-125 max-w-full"
            title="source/components/toggle.tsx"
            label="how the toggle takes its props"
            language="tsx"
            hasLineNumbers
            startLine={drawn.startLine}
            code={drawn.code}
          />
        </PartFigure>
      }
    />
  );
};
