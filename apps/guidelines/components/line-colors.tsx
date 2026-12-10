import { color } from "@pcx-agency/design-system/color";
import type { CSSProperties } from "react";

import { Section } from "./section";

// The scales of the brand colors and of the neutral, by their keys.
const scales = [...color.brands, color.neutral];

// A shade of a scale, as the variable of its token.
const shadeOf = function shadeOf(scale: string, step: number): string {
  return (
    scales
      .find((entry) => entry.key === scale)
      ?.shades.find((shade) => shade.step === step)?.css ?? ""
  );
};

// A share of a color, in percent, with the ground showing through the rest.
const mix = function mix(shade: string, share: number): string {
  return `color-mix(in srgb, ${shade} ${share}%, transparent)`;
};

type Wash = { scale: string; step: number; share: number };

// One small frame in a color on a ground: the shade that draws it, how strong its lines and
// the strokes of its hatch are, in percent, and the wash of its margin.
type Sample = { step: number; lines: number; hatch: number; wash: Wash | null };

type LineColor = {
  // The scale of the color.
  key: string;
  // What the color carries, in the owner's words.
  job: string;
  // Its frame on each ground, in the order of the grounds.
  samples: readonly [Sample, Sample, Sample];
};

// The margin of every frame on the brand field takes the darkest shade of that field.
const purpleWash = { scale: "deep-tech-purple", step: 950, share: 40 };

// The line color roles, in the owner's order, each with its frame on the three grounds. The
// owner accepted these shades and strengths on the sample screen, and set the roles on
// 2026-12-05 as flexible, general usage rules. A lighter color takes weaker lines on a dark
// ground and a deeper shade on a light one, so the five frames weigh the same.
const lineColors: readonly LineColor[] = [
  {
    key: "deep-tech-purple",
    job: "The frame",
    samples: [
      {
        step: 500,
        lines: 42,
        hatch: 46,
        wash: { scale: "deep-tech-purple", step: 900, share: 38 },
      },
      {
        step: 900,
        lines: 40,
        hatch: 42,
        wash: { scale: "deep-tech-purple", step: 900, share: 5 },
      },
      { step: 300, lines: 38, hatch: 40, wash: purpleWash },
    ],
  },
  {
    key: "electric-blue",
    job: "Active and selected",
    samples: [
      {
        step: 500,
        lines: 36,
        hatch: 40,
        wash: { scale: "electric-blue", step: 950, share: 50 },
      },
      {
        step: 600,
        lines: 42,
        hatch: 44,
        wash: { scale: "electric-blue", step: 600, share: 5 },
      },
      { step: 400, lines: 42, hatch: 46, wash: purpleWash },
    ],
  },
  {
    key: "digital-pink",
    job: "Emphasis",
    samples: [
      {
        step: 400,
        lines: 32,
        hatch: 36,
        wash: { scale: "digital-pink", step: 950, share: 50 },
      },
      {
        step: 600,
        lines: 38,
        hatch: 40,
        wash: { scale: "digital-pink", step: 600, share: 4 },
      },
      { step: 400, lines: 42, hatch: 46, wash: purpleWash },
    ],
  },
  {
    key: "innovation-yellow",
    job: "Points only",
    samples: [
      {
        step: 300,
        lines: 26,
        hatch: 30,
        wash: { scale: "innovation-yellow", step: 950, share: 50 },
      },
      {
        step: 700,
        lines: 44,
        hatch: 46,
        wash: { scale: "innovation-yellow", step: 700, share: 5 },
      },
      { step: 300, lines: 36, hatch: 40, wash: purpleWash },
    ],
  },
  {
    key: "slate",
    job: "Quiet lines in content",
    samples: [
      { step: 400, lines: 30, hatch: 20, wash: null },
      { step: 500, lines: 38, hatch: 32, wash: null },
      { step: 300, lines: 30, hatch: 26, wash: purpleWash },
    ],
  },
];

const nameOf = function nameOf(key: string): string {
  return scales.find((entry) => entry.key === key)?.name ?? "";
};

// The three grounds a line stands on: the ground of each theme, and the field of the brand.
// Each names the theme whose ring stands around its field.
const grounds = [
  {
    key: "dark",
    name: `${color.neutral.name} ${color.steps.at(-1)}`,
    theme: "dark",
    field: shadeOf("slate", color.steps.at(-1) ?? 0),
  },
  {
    key: "light",
    name: `${color.neutral.name} ${color.steps[0]}`,
    theme: "light",
    field: shadeOf("slate", color.steps[0] ?? 0),
  },
  {
    key: "brand",
    name: nameOf("deep-tech-purple"),
    theme: "dark",
    field: color.brands.find((brand) => brand.key === "deep-tech-purple")?.css,
  },
] as const;

type FrameSampleProps = {
  // The scale of the color that draws the frame.
  scale: string;
  sample: Sample;
  ground: (typeof grounds)[number];
};

// One small frame in the color of its row: a hatched margin, a rule, a dash and a point, each
// drawn by its device. The devices read their colors from variables, which the frame sets.
const FrameSample = function FrameSample({
  scale,
  sample,
  ground,
}: FrameSampleProps) {
  const ink = shadeOf(scale, sample.step);
  const { wash } = sample;
  const style = {
    "--sample-ground": ground.field,
    "--sample-ink": ink,
    "--sample-line": mix(ink, sample.lines),
    "--dash-color": mix(ink, sample.lines),
    "--hatch-stroke": mix(ink, sample.hatch),
    "--hatch-fill":
      wash === null
        ? "transparent"
        : mix(shadeOf(wash.scale, wash.step), wash.share),
  } as CSSProperties;
  return (
    <div
      data-theme={ground.theme}
      style={style}
      className="relative h-26 overflow-hidden rounded-field bg-(--sample-ground) inner-ring max-phone:h-20"
      aria-hidden="true">
      <i className="absolute inset-y-0 left-0 w-9 border-r border-(--sample-line) hatch bg-scroll max-phone:w-6" />
      <i className="absolute top-[38%] right-0 left-9 h-(--line-hairline) bg-(--sample-line) max-phone:left-6" />
      <i className="absolute top-[70%] right-0 left-9 h-(--line-hairline) dash-top max-phone:left-6" />
      <i className="absolute top-[38%] left-[68%] -m-1.5 point bg-(--sample-ground) text-(--sample-ink)" />
    </div>
  );
};

// The lead, in the owner's words. Its last two words stay together, so the last line never
// holds one word alone.
const lead =
  "Which colors carry the lines, and on which grounds. These are flexible, general usage rules, and they can be broken sometimes.";

const columns =
  "grid grid-cols-[176px_minmax(0,1fr)] items-center gap-x-6 max-narrow:grid-cols-1 max-narrow:gap-y-3";

const fields = "grid grid-cols-3 items-end gap-3 max-phone:gap-2";

// Which color carries which line: the frame drawn in each color, on each of the three grounds,
// with the shade that draws it under each frame.
export const LineColors = function LineColors() {
  return (
    <Section id="line-colors" title="Line colors" text={lead}>
      {/* The names of the grounds, over their columns. Each frame names its ground again for
          a screen reader, so this row is for the eye. */}
      <div className={`pb-3 ${columns}`} aria-hidden="true">
        <p className="label max-narrow:hidden">Lines</p>
        <div className={fields}>
          {grounds.map((ground) => (
            <p key={ground.key} className="label">
              On {ground.name}
            </p>
          ))}
        </div>
      </div>
      <ul className="dash-top">
        {lineColors.map((lineColor) => (
          <li
            key={lineColor.key}
            className={`pt-4 pb-3.5 not-first:dash-top ${columns}`}>
            <div>
              <h3 className="text-sub-heading text-ink">
                {nameOf(lineColor.key)}
              </h3>
              <p className="mt-0.5 label">{lineColor.job}</p>
            </div>
            <ul className={fields}>
              {grounds.map((ground, index) => {
                const sample = lineColor.samples[index];
                return sample === undefined ? null : (
                  <li key={ground.key}>
                    <FrameSample
                      scale={lineColor.key}
                      sample={sample}
                      ground={ground}
                    />
                    <p className="mt-2 label">
                      <span className="sr-only">On {ground.name}, </span>
                      Step {sample.step}
                    </p>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
      <p className="dash-top pt-4 text-body text-pretty text-muted-ink">
        <strong className="font-semi-bold text-ink">
          The reasons behind the roles.
        </strong>{" "}
        The frame takes a primary color. Electric Blue means an action, so blue
        lines read as links. Digital Pink and Innovation Yellow stay rare by the
        usage ratio.
      </p>
    </Section>
  );
};
