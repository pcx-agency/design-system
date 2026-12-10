import { IconChevron } from "@pcx-agency/design-system/components/icons";
import { logoMeasures } from "@pcx-agency/design-system/logo";

import { Logo, bar, heights, marginInLine } from "./logo";
import { guide } from "./logo-lines";
import { inBars } from "./logo-words";
import { halves } from "./pages";
import { Section } from "./section";

// The drawing is a page of these guidelines, two and a half times its size: the top bar, the
// start of the page, and the foot. Its measures are the measures of the frame at the width of
// the window, so the drawing follows the page it stands on.
const scale = 2.5;
const margin = "w-[calc(var(--frame-margin)*2.5)]";
const start = "pl-[calc((var(--frame-margin)+var(--frame-padding))*2.5)]";
const startEdge = "left-[calc((var(--frame-margin)+var(--frame-padding))*2.5)]";
const barHeight = "h-[calc(var(--frame-bar)*2.5)]";
const underBar = "top-[calc(var(--frame-bar)*2.5)]";

// A tick at one end of a measure.
const tick = "absolute -left-1.5 h-(--line-hairline) w-[13px] bg-frame-ink";

// The margin under the mark, as its measures name it.
const under = inBars(logoMeasures.lineMargin * bar);

type MeasureProps = {
  // The height of the mark on the page, in pixels.
  height: number;
  // The color of the mark, as the page draws it there.
  look: string;
};

// The mark as a page draws it in a line, enlarged. The measure of its height stands before it,
// with the height on the measure. The margin it keeps under it is a hatched band, with its
// name under the band.
const Measure = function Measure({ height, look }: MeasureProps) {
  const drawn = height * scale;
  return (
    <div className="relative flex-none">
      <Logo heightInLine={drawn} className={look} />
      <i
        className="absolute inset-x-0 bottom-0 hatch-frame"
        style={{ height: marginInLine(drawn) }}
      />
      <span className="absolute top-full left-1/2 mt-2.5 -translate-x-1/2 label whitespace-nowrap">
        {under}
      </span>
      <i
        className="absolute top-0 right-full mr-7 w-(--line-hairline) bg-frame-ink"
        style={{ height: `${drawn}px` }}>
        <i className={`top-0 ${tick}`} />
        <i className={`bottom-0 ${tick}`} />
        <span className="absolute top-1/2 left-1/2 -translate-1/2 bg-ground py-0.5 label not-italic">
          {height}
        </span>
      </i>
    </div>
  );
};

// The middle of a line of the page: a guide from the edge the content starts on. It runs
// through the gap of the mark, and through the middle of what stands beside the mark.
const Middle = function Middle() {
  return (
    <i className={`absolute top-1/2 right-0 h-px ${startEdge}`}>
      <svg className="block h-px w-full overflow-visible">
        <line className={guide} x1="0" y1="50%" x2="100%" y2="50%" />
      </svg>
    </i>
  );
};

// A link of the top bar, as the bar draws it.
const link = "rounded-pill py-1.5 text-small whitespace-nowrap";

// The page this drawing stands on is one of the brand half, so that half is marked as the
// bar marks it.
const current = "/logo";

// Where the mark stands on a page of these guidelines: at the start of the top bar, and at
// the start of the foot. The page is drawn enlarged, so the mark is never placed small here.
export const LogoPlacement = function LogoPlacement() {
  return (
    <Section
      id="placement"
      title="Placement"
      text={`The mark starts the top bar and the foot, on the edge the content starts on. It is ${heights.topBar} pixels high in the bar, and ${heights.foot} in the foot. In a line with other things it keeps ${under.toLowerCase()} of margin under it, so the middle of the line runs through its gap.`}
      isFlush>
      <figure className="flex grow flex-col">
        <div
          className="relative flex grow flex-col overflow-hidden"
          aria-hidden="true">
          <div
            className={`relative flex flex-none items-center gap-[50px] border-b border-line ${barHeight} ${start}`}>
            <Middle />
            <Measure height={heights.topBar} look="text-ink" />
            {/* The links of the bar keep the size the bar gives them, and the drawing enlarges
                them. The line before them stays a hairline, as every line of the drawing. */}
            <div className="relative h-20 flex-none border-l border-line max-tablet:hidden">
              <div className="absolute top-1/2 left-[30px] flex origin-left -translate-y-1/2 scale-[2.5] items-center gap-1">
                {halves.map((half) => {
                  const isCurrent = half.pages.some(
                    (page) => page.path === current,
                  );
                  const look = isCurrent
                    ? "font-semi-bold text-ink"
                    : "font-medium text-muted-ink";
                  return half.pages.length > 1 ? (
                    <span
                      key={half.key}
                      className={`inline-flex items-center gap-1 bg-ground pr-1.5 pl-2 ${link} ${look}`}>
                      {half.name}
                      <IconChevron className="size-3.5 rotate-90" />
                    </span>
                  ) : (
                    <span
                      key={half.key}
                      className={`bg-ground px-2 ${link} ${look}`}>
                      {half.pages[0].name}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
          <div className={`flex min-h-28 grow items-center ${start}`}>
            <span className="pl-5 label">The edge the content starts on</span>
          </div>
          <div
            className={`relative flex flex-none items-center border-t border-line py-[70px] ${start}`}>
            <Middle />
            <Measure height={heights.foot} look="text-muted-ink" />
          </div>
          {/* The margin of the frame, as the frame draws it: it starts under the bar and runs
              through the foot. */}
          <i
            className={`absolute bottom-0 left-0 border-x border-line hatch bg-scroll ${margin} ${underBar}`}
          />
          {/* The edge the content of a page starts on: a guide down the drawing. */}
          <svg
            className={`absolute inset-y-0 h-full w-px overflow-visible ${startEdge}`}>
            <line className={guide} x1="50%" y1="0" x2="50%" y2="100%" />
          </svg>
        </div>
        <figcaption className="flex justify-between gap-4 border-t border-line px-frame-padding py-4 label">
          <span>A page of these guidelines</span>
          <span>Two and a half times its size</span>
        </figcaption>
      </figure>
    </Section>
  );
};
