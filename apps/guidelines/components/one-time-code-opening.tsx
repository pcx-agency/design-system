import { Fragment } from "react";

import {
  confirmation,
  oneTimeCodeMeasures as measures,
} from "./one-time-code-data";
import { CodeSample } from "./one-time-code-sample";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Height", detail: `${measures.height}px` },
  { term: "Separator", detail: `${measures.separator}px` },
  { term: "Characters", detail: "Digits" },
];

// The figure holds the first digits of the code in focus: the outline around the whole code,
// and the quiet field on the next character, so it shows what the part does while a person types.
export const OneTimeCodeOpening = function OneTimeCodeOpening() {
  return (
    <Opening
      title="One-time code"
      lead={
        <Fragment>
          A field for the <Highlight>short code</Highlight> that arrives by
          email or by message. Each character is its own box, and a code that is
          pasted, or offered by a phone, fills them all at once.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="A code of six digits, half typed">
          <CodeSample
            defaultValue={confirmation.cutOff}
            focusAt={confirmation.cutOff.length}
          />
        </PartFigure>
      }
    />
  );
};
