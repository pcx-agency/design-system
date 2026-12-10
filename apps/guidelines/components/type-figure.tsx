"use client";

import { Fragment, useEffect, useId, useRef, useState } from "react";
import type { CSSProperties } from "react";

// The letters, in the units of the drawing. The drawing is as wide as its viewBox.
const width = 800;
const height = 720;
const fontSize = 540;
const baseline = 500;
const word = "Fly";
// Room on the left for the names of the lines, in pixels.
const gutter = 96;
// How far the note on the ascender stands above the letter, in pixels.
const leader = 20;

// Where each line and edge sits, in the units of the drawing. Measured from the rendered font.
type Metrics = {
  ascender: number;
  baseline: number;
  capHeight: number;
  xHeight: number;
  descender: number;
  left: number;
  right: number;
  // The middle of the tall letter, where the note on the ascender points.
  ascenderCenter: number;
};

// Each letter of the word sits on one line: F on the cap height, l on the ascender, y on the
// x-height and the descender. The numbers come from the font the page really draws with, so the
// lines hold when the system font stands in for Gilroy.
const measure = async function measure(
  text: SVGTextElement,
): Promise<Metrics | null> {
  const style = window.getComputedStyle(text);
  const font = `${style.fontWeight} ${fontSize}px ${style.fontFamily}`;
  try {
    await document.fonts.load(font, word);
  } catch {
    // The font can't load. The canvas falls back the way the page does, so the numbers still hold.
  }
  const context = document.createElement("canvas").getContext("2d");
  if (!context || text.getNumberOfChars() < word.length) {
    return null;
  }
  context.font = font;
  const capital = context.measureText("F");
  const tall = context.measureText("l");
  const short = context.measureText("x");
  const tail = context.measureText("y");
  return {
    ascender: baseline - tall.actualBoundingBoxAscent,
    baseline,
    capHeight: baseline - capital.actualBoundingBoxAscent,
    xHeight: baseline - short.actualBoundingBoxAscent,
    descender: baseline + tail.actualBoundingBoxDescent,
    left: text.getStartPositionOfChar(0).x - capital.actualBoundingBoxLeft,
    right:
      text.getStartPositionOfChar(word.length - 1).x +
      tail.actualBoundingBoxRight,
    ascenderCenter:
      text.getStartPositionOfChar(1).x +
      (tall.actualBoundingBoxRight - tall.actualBoundingBoxLeft) / 2,
  };
};

type Line = {
  key: "capHeight" | "xHeight" | "baseline" | "descender";
  name: string;
};

// The ascender has no line of its own. In Gilroy it stands only a little above the cap height,
// and two lines that close read as one. The figure paints that small rise instead.
const lines: readonly Line[] = [
  { key: "capHeight", name: "Cap height" },
  { key: "xHeight", name: "x-height" },
  { key: "baseline", name: "Baseline" },
  { key: "descender", name: "Descender" },
];

// The drawing is hidden from assistive technology, so these words say what it shows.
const summary = `The word ${word} in the display weight, on its lines. The capital F reaches the cap height. The l reaches the ascender. The y reaches the x-height and drops to the descender. All the letters stand on the baseline.`;

const topOf = function topOf(y: number): string {
  return `${(y / height) * 100}%`;
};

const leftOf = function leftOf(x: number): string {
  return `calc(${gutter}px + (100% - ${gutter}px) * ${x / width})`;
};

const letterStyle: CSSProperties = {
  fontFamily: "var(--font-sans)",
  fontWeight: "var(--font-weight-display)",
  letterSpacing: "var(--text-display--letter-spacing)",
};

// The word in the display weight, with dashed guides on four of its lines and its two edges,
// a name on each line, and a point where the edges meet the cap height and the baseline.
// The part of the tall letter that rises above the cap height is painted in the highlight
// color, with a note on it: that is the ascender.
export const TypeFigure = function TypeFigure() {
  const textReference = useRef<SVGTextElement>(null);
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const identifier = useId();
  const riseClip = `${identifier}rise`;
  const bodyClip = `${identifier}body`;

  useEffect(() => {
    const text = textReference.current;
    if (!text) {
      return undefined;
    }
    let isCurrent = true;
    const update = function update() {
      void measure(text).then((next) => {
        if (isCurrent && next) {
          setMetrics(next);
        }
      });
    };
    update();
    // Measure again when a font arrives.
    document.fonts.addEventListener("loadingdone", update);
    return () => {
      isCurrent = false;
      document.fonts.removeEventListener("loadingdone", update);
    };
  }, []);

  const edges = metrics ? [metrics.left, metrics.right] : [];
  const pointed = metrics ? [metrics.capHeight, baseline] : [];
  // The rise is only drawn when the font has one.
  const rise = metrics && metrics.ascender < metrics.capHeight ? metrics : null;

  return (
    <div
      className="relative isolate w-[min(100%,400px)] max-tablet:w-[min(100%,440px)]"
      style={{ paddingLeft: gutter } as CSSProperties}>
      <p className="sr-only">{summary}</p>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${width} ${height}`}
        className="relative z-1 block h-auto w-full overflow-visible"
        aria-hidden="true">
        {rise && (
          <defs>
            <clipPath id={riseClip}>
              <rect x={0} y={0} width={width} height={rise.capHeight} />
            </clipPath>
            <clipPath id={bodyClip}>
              <rect
                x={0}
                y={rise.capHeight}
                width={width}
                height={height - rise.capHeight}
              />
            </clipPath>
          </defs>
        )}
        <text
          ref={textReference}
          x={width / 2}
          y={baseline}
          textAnchor="middle"
          fontSize={fontSize}
          className="fill-ink"
          clipPath={rise ? `url(#${bodyClip})` : undefined}
          style={letterStyle}>
          {word}
        </text>
        {rise && (
          <text
            x={width / 2}
            y={baseline}
            textAnchor="middle"
            fontSize={fontSize}
            className="fill-highlight"
            clipPath={`url(#${riseClip})`}
            style={letterStyle}>
            {word}
          </text>
        )}
      </svg>
      <div
        className={`absolute inset-0 transition-opacity duration-motion ${metrics ? "opacity-100" : "opacity-0"}`}
        aria-hidden="true">
        {lines.map((line) => {
          const top = topOf(metrics?.[line.key] ?? baseline);
          return (
            <Fragment key={line.key}>
              <span
                className="absolute -right-[100vw] -left-[100vw] h-px dash-top"
                style={{ top }}
              />
              <span
                className="absolute left-0 pt-1.5 label whitespace-nowrap"
                style={{ top }}>
                {line.name}
              </span>
            </Fragment>
          );
        })}
        {edges.map((x) => (
          <span
            key={x}
            className="absolute -top-[100vh] -bottom-[100vh] w-px dash-left"
            style={{ left: leftOf(x) }}
          />
        ))}
        {edges.flatMap((x) =>
          pointed.map((y) => (
            <span
              key={`${x} ${y}`}
              className="absolute z-2 -mt-1.5 -ml-1.5 point bg-ground text-frame-ink"
              style={{ left: leftOf(x), top: topOf(y) }}
            />
          )),
        )}
        {rise && (
          <Fragment>
            <span
              className="absolute z-2 w-px bg-highlight"
              style={{
                left: leftOf(rise.ascenderCenter),
                top: `calc(${topOf(rise.ascender)} - ${leader + 4}px)`,
                height: leader,
              }}
            />
            <span
              className="absolute z-2 -translate-x-1/2 -translate-y-full label whitespace-nowrap text-ink"
              style={{
                left: leftOf(rise.ascenderCenter),
                top: `calc(${topOf(rise.ascender)} - ${leader + 8}px)`,
              }}>
              Ascender
            </span>
          </Fragment>
        )}
      </div>
    </div>
  );
};
