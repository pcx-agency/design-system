import { color } from "@pcx.agency/design-system/color";
import { logoMeasures } from "@pcx.agency/design-system/logo";
import { Fragment } from "react";

import { FlatMark } from "./logo";
import { grounds } from "./logo-grounds";
import { inBars } from "./logo-words";
import { Highlight, Opening, OpeningFigure } from "./opening";
import { inWords } from "./opening-facts";

const { logo } = color;

const facts = [
  { term: "Versions", detail: "One" },
  { term: "Height", detail: inBars(logo.height) },
  { term: "Color", detail: "One, flat" },
  { term: "Grounds", detail: inWords(grounds.length) },
  { term: "Clear space", detail: `${inWords(logoMeasures.clearSpace)} bar` },
  { term: "Smallest size", detail: `${logoMeasures.smallest} pixels high` },
];

// The mark is as tall as the title and the lead together, so the title stands beside it.
export const LogoOpening = function LogoOpening() {
  return (
    <Opening
      title="Logo"
      isTitleBeside
      lead={
        <Fragment>
          The one mark of PCX, with its construction, the room it keeps, and{" "}
          <Highlight>its rules</Highlight>.
        </Fragment>
      }
      facts={facts}
      figure={
        <OpeningFigure caption="The mark, drawn from bars and circles">
          <FlatMark width="w-[min(100%,600px)] max-tablet:w-[min(100%,420px)]" />
        </OpeningFigure>
      }
    />
  );
};
