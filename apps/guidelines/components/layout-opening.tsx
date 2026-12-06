import { color } from "@pcx-agency/design-system/color";
import { layout } from "@pcx-agency/design-system/layout";

import { MeasureEdge } from "./measure-edge";
import { OpeningFacts, inWords } from "./opening-facts";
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

export const LayoutOpening = function LayoutOpening() {
  return (
    <section className="grid grid-cols-2 items-stretch max-tablet:block">
      <div className="col-start-1 px-frame-padding pt-22 pb-19 max-tablet:pt-16 max-tablet:pb-12">
        <p className="flex items-center gap-3 label text-soft-ink">
          <span className="inline-flex gap-[3px]" aria-hidden="true">
            {color.brands.map((brand) => (
              <i
                key={brand.key}
                className="size-2.5 rounded-full inner-ring"
                style={{ backgroundColor: brand.css }}
              />
            ))}
          </span>
          Brand guidelines
        </p>
        <h1 className="mt-7 -ml-[0.05em] text-display-large text-ink">
          Layout
        </h1>
        <p className="mt-9 max-w-[30em] text-lead text-muted-ink">
          {inWords(layout.spaces.length)} steps of space on a unit of{" "}
          <mark className="bg-transparent whitespace-nowrap text-ink underline decoration-highlight decoration-dashed decoration-1 underline-offset-3">
            {inWords(layout.unit).toLowerCase()} pixels
          </mark>
          , one frame for every page, and{" "}
          {inWords(layout.breakpoints.length).toLowerCase()} widths where a
          layout changes.
        </p>
      </div>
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
      <OpeningFacts facts={facts} />
    </section>
  );
};
