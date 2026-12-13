import { test } from "node:test";

import { codeFiles, noBreach, sourceText } from "./website.ts";

// The rule of the owner for a measure: a number is even, or it ends in 5. The words test holds
// the numbers a person reads, and leaves code alone. This one holds the numbers a class writes
// by hand, in the brackets of a Tailwind class such as `max-w-[20em]`, `leading-[1.6]` or
// `text-[clamp(24px,2.4vw,34px)]`. A number counts by its last digit, so 1.6 and 0.04 hold and
// 1.7 and 0.03 don't. What this leaves out: a bracket that names a color, a variable or a part
// of a selector, such as `[color:--role-ink]`, `[&_svg]` or `data-[state=open]`, and a number
// joined to a letter or a hash, such as `h1` or a color in hex. What it can't see: a number a
// class takes from a token or builds at run time, and the measures of a drawing, which are code.

// A Tailwind class with a value in brackets, and the number in it.
const bracketClass = /(?<![\w[])([a-z@][\w:@/.-]*?-)\[([^\]\s"'`]+)\]/g;
const numberIn = /(?<![A-Za-z0-9#.])-?(\d+(?:\.\d+)?)/g;

// The brackets that hold no measure: a color, a variable, or a part of a selector.
const holdsNoMeasure = function holdsNoMeasure(
  prefix: string,
  inner: string,
): boolean {
  const utility = prefix.split(":").at(-1) ?? "";
  return (
    /^(?:color:|&|--)/.test(inner) ||
    /^(?:data|aria|has-data|group-data|peer-data|nth|supports)/.test(utility)
  );
};

const isEvenOrFive = function isEvenOrFive(number: string): boolean {
  return /[024685]$/.test(number);
};

// Odd values that stand today, each with its file. Each is an open point, held here so that no
// other one comes in: a value leaves this list when its file is next refined.
const knownValues: readonly { file: string; values: readonly string[] }[] = [
  { file: "components/aspect-ratio-data.ts", values: ["flex-[27]"] },
  {
    file: "components/carousel-vertical.tsx",
    values: ["h-[calc(56.25cqi+--spacing(11))]"],
  },
  {
    file: "components/chart-colors.tsx",
    values: ["grid-cols-[88px_minmax(0,1fr)_14rem]"],
  },
  { file: "components/chip-fact.tsx", values: ["max-wide:py-[9px]"] },
  {
    file: "components/cinematic-parts.tsx",
    values: [
      "grid-cols-[auto_minmax(0,1fr)]",
      "grid-cols-[minmax(0,3fr)_minmax(0,2fr)]",
    ],
  },
  {
    file: "components/collapsible-in-use.tsx",
    values: ["grid-cols-[minmax(0,1fr)_minmax(0,24rem)]"],
  },
  {
    file: "components/collapsible-list.tsx",
    values: [
      "grid-cols-[minmax(0,1fr)_8rem_6rem]",
      "max-phone:grid-cols-[minmax(0,1fr)_auto]",
    ],
  },
  {
    file: "components/color-rows.tsx",
    values: [
      "grid-cols-[104px_minmax(0,1fr)]",
      "grid-cols-[88px_minmax(0,1fr)]",
      "grid-cols-[repeat(3,auto)]",
      "max-tablet:min-h-[3lh]",
      "min-h-[3lh]",
    ],
  },
  { file: "components/combo-box-held.tsx", values: ["h-[359px]"] },
  { file: "components/command-shown.tsx", values: ["h-[291px]"] },
  {
    file: "components/context-menu-held.tsx",
    values: ["h-[179px]", "h-[283px]"],
  },
  {
    file: "components/devices-underline.tsx",
    values: ["grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"],
  },
  {
    file: "components/dialog-widths.tsx",
    values: [
      "grid-cols-[minmax(0,1fr)_auto]",
      "narrow:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_6rem]",
    ],
  },
  { file: "components/hint-beside.tsx", values: ["pl-[119px]", "pr-[119px]"] },
  {
    file: "components/illustration-platform.tsx",
    values: ["grid-cols-[3fr_2fr]"],
  },
  {
    file: "components/illustration-recipe.tsx",
    values: ["grid-cols-[3fr_2fr]"],
  },
  {
    file: "components/input-in-use.tsx",
    values: ["grid-cols-[minmax(0,1fr)_minmax(0,22rem)]"],
  },
  {
    file: "components/line-colors.tsx",
    values: ["grid-cols-[176px_minmax(0,1fr)]"],
  },
  { file: "components/logo-placement.tsx", values: ["w-[13px]"] },
  { file: "components/menu-bar-data.ts", values: ["h-[187px]", "h-[227px]"] },
  { file: "components/menu-deleting.tsx", values: ["h-[219px]"] },
  { file: "components/menu-looks.tsx", values: ["h-[219px]"] },
  { file: "components/menu-sections.tsx", values: ["h-[283px]"] },
  { file: "components/menu-states.tsx", values: ["h-[179px]"] },
  {
    file: "components/multi-line-input-grows.tsx",
    values: ["grid-cols-[minmax(0,1fr)_auto]"],
  },
  {
    file: "components/one-time-code-in-use.tsx",
    values: ["grid-cols-[minmax(0,1fr)_auto]"],
  },
  { file: "components/opening.tsx", values: ["gap-[3px]"] },
  {
    file: "components/progress-colors.tsx",
    values: ["grid-cols-[minmax(0,1fr)_14rem]"],
  },
  {
    file: "components/row.tsx",
    values: [
      "grid-cols-[144px_minmax(0,1fr)_auto]",
      "grid-cols-[72px_minmax(0,1fr)_auto]",
      "grid-cols-[96px_minmax(0,1fr)_auto]",
      "grid-cols-[minmax(0,18rem)_minmax(0,1fr)_auto]",
      "grid-cols-[minmax(0,1fr)_auto]",
      "grid-cols-[minmax(0,20rem)_minmax(0,1fr)_auto]",
      "grid-cols-[minmax(0,24rem)_minmax(0,1fr)_auto]",
      "grid-cols-[minmax(0,25rem)_minmax(0,1fr)_auto]",
      "max-narrow:grid-cols-[64px_minmax(0,1fr)]",
    ],
  },
  {
    file: "components/rule-list.tsx",
    values: ["text-[length:calc(1em*10/11)]"],
  },
  {
    file: "components/section.tsx",
    values: ["grid-cols-[minmax(264px,3fr)_minmax(0,9fr)]"],
  },
  { file: "components/select-held.tsx", values: ["h-[331px]"] },
  {
    file: "components/shade-scales.tsx",
    values: [
      "grid-cols-[176px_minmax(0,1fr)]",
      "max-tablet:grid-cols-[136px_minmax(0,1fr)]",
    ],
  },
  {
    file: "components/slider-colors.tsx",
    values: ["grid-cols-[88px_minmax(0,1fr)_14rem]"],
  },
  {
    file: "components/slider-in-use.tsx",
    values: ["grid-cols-[minmax(0,1fr)_auto]"],
  },
  {
    file: "components/spinner-places.tsx",
    values: [
      "grid-cols-[minmax(0,1fr)_auto_auto]",
      "max-narrow:grid-cols-[minmax(0,1fr)_auto]",
    ],
  },
  {
    file: "components/table-states.tsx",
    values: ["grid-cols-[minmax(0,10rem)_minmax(0,1fr)_auto]"],
  },
  { file: "components/theme-switch.tsx", values: ["p-[3px]"] },
  {
    file: "components/toast-in-use.tsx",
    values: ["grid-cols-[minmax(0,1fr)_minmax(0,22rem)]"],
  },
  {
    file: "components/toggle-group-looks.tsx",
    values: ["phone:grid-cols-[16rem_7rem]"],
  },
  {
    file: "components/type-in-use.tsx",
    values: ["grid-cols-[minmax(0,1fr)_200px]"],
  },
  { file: "components/type-scale.tsx", values: ["tablet:min-h-[3lh]"] },
  { file: "components/type-weights.tsx", values: ["text-[33cqi]"] },
  {
    file: "components/usage-ratio.tsx",
    values: ["grid-cols-[12px_minmax(0,1fr)_72px]"],
  },
];

const isKnown = function isKnown(file: string, value: string): boolean {
  return knownValues.some(
    (known) => known.file === file && known.values.includes(value),
  );
};

// Each class of a file whose brackets hold an odd number, with its line.
const classesAgainstRule = function classesAgainstRule(file: string) {
  return sourceText(file)
    .split("\n")
    .flatMap((text, index) =>
      [...text.matchAll(bracketClass)].flatMap(([whole, prefix, inner]) => {
        if (
          prefix === undefined ||
          inner === undefined ||
          holdsNoMeasure(prefix, inner)
        ) {
          return [];
        }
        const measures = inner.replaceAll(/var\([^)]*\)/g, "");
        const odd = [...measures.matchAll(numberIn)]
          .map(([, number]) => number ?? "")
          .filter((number) => !isEvenOrFive(number));
        return odd.length === 0 ? [] : [{ line: index + 1, value: whole, odd }];
      }),
    );
};

test("a number in the brackets of a class is even or 5", () => {
  noBreach(
    codeFiles.flatMap((file) =>
      classesAgainstRule(file)
        .filter(({ value }) => !isKnown(file, value))
        .map(
          ({ line, value, odd }) =>
            `${file}:${String(line)}: "${value}" holds ${odd.join(", ")}. Use an even number, or one that ends in 5.`,
        ),
    ),
  );
});

test("each known odd value still stands", () => {
  noBreach(
    knownValues.flatMap(({ file, values }) => {
      const found = new Set(classesAgainstRule(file).map(({ value }) => value));
      return values
        .filter((value) => !found.has(value))
        .map(
          (value) =>
            `${file}: "${value}" is gone or even now. Take it off the known values.`,
        );
    }),
  );
});
