"use client";

import { typography } from "@pcx.agency/design-system/typography";
import { useState } from "react";

import { ChoiceStrip } from "./choice-strip";
import { CopyButton } from "./copy-button";
import { Section } from "./section";
import { TypeStage } from "./type-stage";

type Style = (typeof typography.styles)[number];

// What each style shows on the stage. The display styles show the word their description names.
const specimens: Record<Style["key"], string> = {
  "display-large": "Color",
  "display": "Typography",
  "title": "A section title",
  "heading": "The name of a thing",
  "sub-heading": "A short heading",
  "lead": "One sentence that opens a page and says what it holds.",
  "body-large":
    "Running text on a wide screen. These pages read in it in a window wider than 1240 pixels, where a column in the body size reads small.",
  "body":
    "Running text for reading at length. It keeps a calm line, so the eye can travel along it without effort.",
  "small": "Notes, captions and the text beside a title.",
  "label": "A label in capitals",
  "code": "text-code",
};

const sizeOf = function sizeOf(style: Style): string {
  return style.smallest === null
    ? `${style.size}px`
    : `${style.smallest}px to ${style.size}px`;
};

const lineHeightOf = function lineHeightOf(style: Style): string {
  return style.lineHeightPixels === null
    ? String(style.lineHeight)
    : `${style.lineHeightPixels}px`;
};

const letterSpacingOf = function letterSpacingOf(style: Style): string {
  return style.letterSpacingEm === 0 ? "0" : `${style.letterSpacingEm}em`;
};

const factsOf = function factsOf(style: Style) {
  return [
    { term: "Size", detail: sizeOf(style) },
    { term: "Line height", detail: lineHeightOf(style) },
    { term: "Weight", detail: String(style.weightValue) },
    { term: "Letter spacing", detail: letterSpacingOf(style) },
  ];
};

// What the style needs on the stage beside its own utility. A display style stays on one line.
// Every other style wraps like running text.
const specimenOf = function specimenOf(style: Style): string {
  return [
    style.utility,
    style.family === "mono" ? "font-mono" : "",
    style.key === "label" ? "uppercase" : "",
    style.isFluid ? "whitespace-nowrap" : "max-w-measure",
  ].join(" ");
};

const items = typography.styles.map((style) => ({
  key: style.key,
  figure: String(style.size),
  name: style.name,
}));

// One style stands on the stage at its real size: the one that is chosen in the strip below it.
export const TypeScale = function TypeScale() {
  const [currentKey, setCurrentKey] = useState<string>("display");
  const current =
    typography.styles.find((style) => style.key === currentKey) ??
    typography.styles[0];

  return (
    <Section
      id="scale"
      title="Scale"
      text="Each style is one utility that sets the size, the line height, the weight and the letter spacing together."
      isFlush
      head={
        <div className="mt-7 grid gap-4 dash-top pt-6">
          <div className="grid justify-items-start gap-1">
            <h3 className="text-heading text-ink">{current.name}</h3>
            {/* The key gives each utility its own button, so a copy result never moves to the
                next one. */}
            <CopyButton
              key={current.utility}
              code={current.utility}
              align="start"
            />
          </div>
          <dl className="dash-between">
            {factsOf(current).map((fact) => (
              <div
                key={fact.term}
                className="flex min-h-9 items-center justify-between gap-3">
                <dt className="label">{fact.term}</dt>
                <dd className="code tabular-nums">{fact.detail}</dd>
              </div>
            ))}
          </dl>
          {/* Beside the stage, the words keep the room of the longest of them, three lines, so
              the block never changes its height while a person points along the styles. */}
          <p className="text-reading text-pretty text-muted-ink tablet:min-h-[3lh]">
            {current.description}
          </p>
        </div>
      }>
      <TypeStage
        height="h-100 grow max-tablet:h-85 max-phone:h-70"
        isTight={current.isFluid}
        specimen={specimenOf(current)}>
        {specimens[current.key]}
      </TypeStage>
      <ChoiceStrip
        label="Styles"
        columns={4}
        items={items}
        current={current.key}
        onChoose={setCurrentKey}
      />
    </Section>
  );
};
