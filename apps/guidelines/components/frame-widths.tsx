"use client";

import { layout } from "@pcx.agency/design-system/layout";
import { useState } from "react";
import type { CSSProperties } from "react";

import { ChoiceStrip } from "./choice-strip";
import { CopyButton } from "./copy-button";
import { MeasureEdge } from "./measure-edge";
import { inWords } from "./opening-facts";
import { Section } from "./section";
import { StagePoints } from "./stage-points";

type Measure = (typeof layout.frame.measures)[number];

const widest = Math.max(
  ...layout.breakpoints.map((breakpoint) => breakpoint.upTo),
);

const items = layout.breakpoints.map((breakpoint) => ({
  key: breakpoint.key,
  figure: String(breakpoint.upTo),
  name: breakpoint.name,
}));

// The dot of each measure in the read-out, in the color its part of the drawing takes.
const dots: Record<Measure["key"], string> = {
  margin: "bg-frame-ink",
  padding: "bg-highlight",
  bar: "bg-muted-ink",
};

// A measure of the window, as a share of the width of the drawing. The drawing is a
// container, so every measure in it keeps to one scale.
const shareOf = function shareOf(pixels: number, window: number): string {
  return `${Number(((pixels / window) * 100).toFixed(2))}cqi`;
};

// A window stands in the middle of the stage at the width that is chosen in the strip,
// drawn in lines: the top bar, a hatched margin and the padding on each side, each with a
// dashed line on its edge from the top of the stage to the bottom, and the width in the
// middle. Each measure takes the color of its dot in the read-out. In a window wider than
// the frame, the frame stands in the middle. On a roomy stage every window keeps to one
// scale. On a small stage each one fills it.
export const FrameWidths = function FrameWidths() {
  const [currentKey, setCurrentKey] = useState<string>("laptop");
  const current =
    layout.breakpoints.find((breakpoint) => breakpoint.key === currentKey) ??
    layout.breakpoints[0];
  const { margin, padding, bar } = current.frame;
  const window = current.upTo;
  // The room on each side of the frame, once the window is wider than it.
  const outside = Math.max(0, (window - layout.frame.width) / 2);

  return (
    <Section
      id="frame"
      title="Frame"
      text={`A page stands in one frame, at most ${layout.frame.width} pixels wide. ${inWords(layout.breakpoints.length)} widths name where a layout changes.`}
      isFlush
      head={
        <div className="mt-7 grid gap-4 dash-top pt-6">
          <div className="grid justify-items-start gap-1">
            <h3 className="text-heading text-ink">{current.name}</h3>
            {/* The key gives each variant its own button, so a copy result never moves to the
                next one. */}
            <CopyButton
              key={current.variant}
              code={current.variant}
              align="start"
            />
          </div>
          <dl className="dash-between">
            {layout.frame.measures.map((measure) => (
              <div
                key={measure.key}
                className="flex min-h-9 items-center justify-between gap-3">
                {/* The padding of the button hangs out, so the dot and the code keep their
                    room. */}
                <dt className="flex items-center gap-0.5">
                  <i
                    className={`size-1.5 flex-none rounded-full ${dots[measure.key]}`}
                    aria-hidden="true"
                  />
                  <CopyButton code={measure.utility} align="right" />
                </dt>
                <dd className="code tabular-nums">
                  {current.frame[measure.key]}px
                </dd>
              </div>
            ))}
          </dl>
          {/* Beside the stage, the words keep the room of the longest of them, five lines, so the
              block never changes its height while a person points along the widths. */}
          <p className="text-reading text-pretty text-muted-ink tablet:min-h-[5lh]">
            {current.description}
          </p>
        </div>
      }>
      <div className="@container relative flex min-h-[440px] grow items-center justify-center overflow-clip px-frame-padding max-tablet:min-h-[360px] max-phone:min-h-[300px]">
        <div
          className="guides w-full @2xl:w-(--share)"
          style={{ "--share": `${(window / widest) * 100}%` } as CSSProperties}>
          <div
            className="@container"
            role="img"
            aria-label={`A window up to ${window} pixels wide. Each margin is ${margin} pixels, the padding is ${padding} pixels, and the top bar is ${bar} pixels high.`}>
            <div className="flex h-[300px] flex-col max-tablet:h-64 max-phone:h-52">
              {/* The top bar: a row with a dashed line under it. */}
              <div
                className="relative flex-none"
                style={{ height: shareOf(bar, window) }}>
                <i className="absolute inset-x-0 bottom-0 h-(--line-hairline) dash-top [--dash-color:var(--role-muted-ink)]" />
              </div>
              <div
                className="flex min-h-0 grow"
                style={{ paddingInline: shareOf(outside, window) }}>
                <i
                  className="relative block flex-none hatch-frame"
                  style={{ width: shareOf(margin, window) }}>
                  {/* Where the window ends on the margin, the guide of the window is its line. */}
                  {outside > 0 ? (
                    <MeasureEdge side="left" tone="frame" />
                  ) : null}
                  <MeasureEdge side="right" tone="frame" />
                </i>
                <i
                  className="relative block flex-none hatch-highlight"
                  style={{ width: shareOf(padding, window) }}>
                  <MeasureEdge side="right" />
                </i>
                {/* The width stands in the middle of the page. In a small drawing of a narrow
                    window it gets smaller, so it keeps its room from the lines beside it.
                    The margin takes back the letter spacing after the last figure. */}
                <p className="grid min-w-0 grow place-items-center">
                  <span className="-mr-[0.02em] block font-sans text-[min(64px,30cqi)] leading-none font-display numeral text-ink [text-box:trim-both_cap_alphabetic] max-tablet:text-[min(48px,30cqi)] max-phone:text-[32px]">
                    {window}
                  </span>
                </p>
                <i
                  className="relative block flex-none hatch-highlight"
                  style={{ width: shareOf(padding, window) }}>
                  <MeasureEdge side="left" />
                </i>
                <i
                  className="relative block flex-none hatch-frame"
                  style={{ width: shareOf(margin, window) }}>
                  <MeasureEdge side="left" tone="frame" />
                  {outside > 0 ? (
                    <MeasureEdge side="right" tone="frame" />
                  ) : null}
                </i>
              </div>
            </div>
          </div>
          <StagePoints />
        </div>
      </div>
      <ChoiceStrip
        label="Widths"
        columns={7}
        items={items}
        current={current.key}
        onChoose={setCurrentKey}
      />
    </Section>
  );
};
