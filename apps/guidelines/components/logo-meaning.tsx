import { color } from "@pcx.agency/design-system/color";

import { bar } from "./logo";
import { viewBoxOf } from "./logo-lines";
import type { View } from "./logo-lines";
import { Section } from "./section";

const { logo } = color;

// The mark is written as two closed outlines, the brace first and the bracket second. Each one
// begins with its own move, so the file of the mark is cut there and never redrawn.
const [brace = "", bracket = ""] = logo.path.split(/(?=M)/);

// The window of a drawing: the mark with room of a bar and a half on every side.
const room = bar * 1.5;
const view: View = {
  left: -room,
  top: -room,
  width: logo.width + room * 2,
  height: logo.height + room * 2,
};

// The two pieces, each drawn solid with the other one faint, in their places in the mark.
const pieces = [
  {
    key: "brace",
    name: "Brace",
    detail: "One bar thick",
    solid: brace,
    faint: bracket,
  },
  {
    key: "bracket",
    name: "Bracket",
    detail: "One bar thick",
    solid: bracket,
    faint: brace,
  },
] as const;

// What the brackets do, and what they stand for, word for word from the brand core.
const meanings = [
  {
    key: "program",
    term: "In a program",
    text: "In a program, brackets give a block its shape. They open it, close it, and hold together everything inside.",
  },
  {
    key: "pcx",
    term: "At PCX",
    text: "For PCX they stand for digital systems, structured information and the architecture under a website. That is the part an owner never sees, and the part PCX reviews, builds, and re-engineers.",
  },
] as const;

// What the mark means: the brace and the bracket it is drawn from, each in its own cell with
// its caption in a cell of its own, and under them what brackets do and what they stand for.
export const LogoMeaning = function LogoMeaning() {
  return (
    <Section
      id="meaning"
      title="Meaning"
      text="The mark is drawn from the brackets of code: a brace and a bracket, one bar thick."
      isFlush>
      <ul className="grid grow grid-cols-2 gap-px bg-line max-phone:grid-cols-1">
        {pieces.map((piece) => (
          <li key={piece.key} className="flex flex-col gap-px">
            <div
              role="img"
              aria-label={`The ${piece.key} of the mark, solid, beside the other piece, faint.`}
              className="grid grow place-items-center bg-ground px-frame-padding py-10">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox={viewBoxOf(view)}
                className="block h-auto w-full"
                aria-hidden="true">
                <path d={piece.faint} className="fill-ink/quiet" />
                <path d={piece.solid} className="fill-ink" />
              </svg>
            </div>
            <div className="flex items-baseline justify-between gap-4 bg-ground px-frame-padding py-5 max-phone:flex-col max-phone:gap-1">
              <p className="text-sub-heading text-ink">{piece.name}</p>
              <p className="label">{piece.detail}</p>
            </div>
          </li>
        ))}
        {meanings.map((meaning) => (
          <li
            key={meaning.key}
            className="bg-ground px-frame-padding pt-8 pb-10">
            <p className="label">{meaning.term}</p>
            <p className="mt-3 max-w-measure text-reading text-pretty text-muted-ink">
              {meaning.text}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
};
