"use client";

import { color } from "@pcx.agency/design-system/color";
import { useState } from "react";

import { Section } from "./section";

type Shade =
  | (typeof color.brands)[number]["shades"][number]
  | (typeof color.neutral.shades)[number];

type Scale = {
  key: string;
  name: string;
  detail: string;
  shades: readonly Shade[];
};

const scales: readonly Scale[] = [
  ...color.brands.map((brand) => ({
    key: brand.key,
    name: brand.name,
    detail: `Brand at ${brand.anchor}`,
    shades: brand.shades,
  })),
  {
    key: color.neutral.key,
    name: color.neutral.name,
    detail: "Neutrals",
    shades: color.neutral.shades,
  },
];

type Outcome = "none" | "copied" | "failed";

type Readout = { shade: Shade; outcome: Outcome } | null;

// What the read-out adds after the code, by how the copy went.
const outcomeWords: Record<Outcome, string> = {
  none: "",
  copied: " copied",
  failed: " not copied",
};

const rowGrid =
  "grid grid-cols-[176px_minmax(0,1fr)] items-center gap-x-6 max-tablet:grid-cols-[136px_minmax(0,1fr)] max-tablet:gap-x-4";

const stepGrid = "m-0 grid list-none grid-cols-11 gap-1 p-0";

export const ShadeScales = function ShadeScales() {
  const [readout, setReadout] = useState<Readout>(null);

  const show = function show(shade: Shade) {
    setReadout((current) =>
      current?.shade.token === shade.token
        ? current
        : { shade, outcome: "none" },
    );
  };

  const copy = async function copy(shade: Shade) {
    let outcome: Outcome = "copied";
    try {
      await navigator.clipboard.writeText(shade.hex);
    } catch {
      // The browser refused the clipboard. The code stays in the read-out to copy by hand.
      outcome = "failed";
    }
    // A copy that finishes late never pulls the read-out back from a shade pointed at since.
    setReadout((current) =>
      current === null || current.shade.token === shade.token
        ? { shade, outcome }
        : current,
    );
  };

  return (
    <Section
      id="shade-scales"
      title="Shade scales"
      text="Each brand color sits at one step of its own scale. Slate carries the neutrals."
      head={
        <div
          className="mt-7 flex items-center gap-3 dash-top pt-5"
          aria-live="polite">
          <span
            className="size-9 flex-none rounded-control bg-well inner-ring transition-colors duration-motion"
            style={readout ? { backgroundColor: readout.shade.css } : undefined}
          />
          <p className="grid min-w-0 gap-0.5">
            <span className="font-mono text-label/5 font-medium tracking-normal text-ink">
              {readout ? readout.shade.token : "Choose a shade"}
            </span>
            <span className="label">
              {readout
                ? `${readout.shade.hex}${outcomeWords[readout.outcome]}`
                : "Its code copies"}
            </span>
          </p>
        </div>
      }>
      <div className={`${rowGrid} pb-3 max-phone:hidden`} aria-hidden="true">
        <span className="label">Step</span>
        <ol className={stepGrid}>
          {color.steps.map((step) => (
            <li
              key={step}
              className="text-center label tracking-[0.02em] tabular-nums">
              {step}
            </li>
          ))}
        </ol>
      </div>
      <div className="dash-between">
        {scales.map((scale) => (
          <div key={scale.key} className={`${rowGrid} py-3.5 max-phone:block`}>
            <p className="grid gap-0.5">
              <strong className="text-small font-semi-bold text-ink">
                {scale.name}
              </strong>
              <span className="label tabular-nums">{scale.detail}</span>
            </p>
            {/* On a phone the eleven steps stand in two rows of six, so each takes a full
                press of 44 pixels. */}
            <ol
              className={`${stepGrid} max-phone:mt-2.5 max-phone:grid-cols-6 max-phone:gap-1`}>
              {scale.shades.map((shade) => (
                <li key={shade.token}>
                  <button
                    type="button"
                    aria-label={`${scale.name} ${shade.step}, ${shade.hex}${shade.isAnchor ? ", the brand code" : ""}`}
                    onPointerEnter={() => show(shade)}
                    onFocus={() => show(shade)}
                    onClick={() => copy(shade)}
                    className="relative block h-14 w-full rounded-control p-0 inner-ring transition-transform duration-motion hover:z-1 hover:scale-108 focus-visible:z-1 focus-visible:scale-108 max-tablet:h-12 max-phone:h-11"
                    style={{ backgroundColor: shade.css, color: shade.ink }}>
                    {shade.isAnchor && (
                      <span
                        className="absolute top-1/2 left-1/2 -mt-1.5 -ml-1.5 point"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <p className="mt-5 flex items-center gap-2.5 label">
        <i className="point" aria-hidden="true" />
        The exact brand code
      </p>
    </Section>
  );
};
