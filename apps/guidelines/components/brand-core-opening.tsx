import { Fragment } from "react";

import { CoreHighlighters } from "./brand-core-highlighters";
import { Highlight, Opening } from "./opening";
import { inWords } from "./opening-facts";

const values = 4;
const principles = 6;
const tones = 5;

const facts = [
  { term: "Name", detail: "PCX" },
  { term: "Roots", detail: "2024" },
  { term: "Values", detail: inWords(values) },
  { term: "Principles", detail: inWords(principles) },
  { term: "Tones", detail: inWords(tones) },
  { term: "Voice", detail: "Calm expert" },
];

// The opening of the Brand core page: the title beside a figure as tall as it. The figure is
// the tool of the page's own device: highlighter pens in the four brand colors, floating over
// the strokes they drew, which stand still for a reader who asked for less motion.
export const CoreOpening = function CoreOpening() {
  return (
    <Opening
      title="Brand core"
      isTitleBeside
      lead={
        <Fragment>
          PCX is a <Highlight>web engineering agency</Highlight>. It reviews,
          builds, and re-engineers websites, web applications, platforms, and
          digital products for business owners who sell products or services
          online.
        </Fragment>
      }
      facts={facts}
      figure={<CoreHighlighters />}
    />
  );
};
