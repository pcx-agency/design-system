import { layout } from "@pcx.agency/design-system/layout";
import { Fragment } from "react";

import { MeasureEdge } from "./measure-edge";
import { Highlight, Opening } from "./opening";
import { inWords } from "./opening-facts";
import { StagePoints } from "./stage-points";

// A band of measured space on a side of the figure.
const band = "relative block w-10 flex-none hatch-highlight max-tablet:w-8";

const hairline = layout.lines.find((line) => line.key === "hairline");

const facts = [
  { term: "Unit", detail: `${layout.unit} pixels` },
  { term: "Steps", detail: inWords(layout.spaces.length) },
  { term: "Widths", detail: inWords(layout.breakpoints.length) },
  { term: "Frame", detail: `${layout.frame.width} pixels` },
  { term: "Corners", detail: inWords(layout.radii.length) },
  { term: "Hairline", detail: `${inWords(hairline?.pixels ?? 0)} pixel` },
];

// The figure measures one unit of space, as tall as the title and the lead together, so the
// title stands beside it.
export const LayoutOpening = function LayoutOpening() {
  return (
    <Opening
      title="Layout"
      isTitleBeside
      lead={
        <Fragment>
          {inWords(layout.spaces.length)} steps of space on a unit of{" "}
          <Highlight>{inWords(layout.unit).toLowerCase()} pixels</Highlight>,
          one frame for every page, and{" "}
          {inWords(layout.breakpoints.length).toLowerCase()} widths where a
          layout changes.
        </Fragment>
      }
      facts={facts}
      figure={
        <figure className="col-start-2 flex flex-col items-center justify-center overflow-hidden border-l border-line px-frame-padding py-10 max-tablet:border-t max-tablet:border-l-0 max-tablet:py-12">
          {/* One unit of space: its size set large in the middle of the figure, between two
                bands of measured space, each with a dashed line on its edge. */}
          <div className="guides w-[min(100%,304px)] max-tablet:w-[min(100%,224px)]">
            <div className="@container">
              <div className="flex aspect-square">
                <i className={band} aria-hidden="true">
                  <MeasureEdge side="right" />
                </i>
                <p className="grid min-w-0 grow place-items-center">
                  <span className="relative block">
                    <span className="block pr-[0.06em] font-sans text-[66cqi] leading-none font-display tracking-[-0.06em] text-ink [text-box:trim-both_cap_alphabetic]">
                      {layout.unit}
                    </span>
                    <span className="absolute top-full left-1/2 mt-5 -translate-x-1/2 label max-tablet:mt-4">
                      Pixels
                    </span>
                  </span>
                </p>
                <i className={band} aria-hidden="true">
                  <MeasureEdge side="left" />
                </i>
              </div>
            </div>
            <StagePoints />
          </div>
          <figcaption className="mt-8 label">One unit of space</figcaption>
        </figure>
      }
    />
  );
};
