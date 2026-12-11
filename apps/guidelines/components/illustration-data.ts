import {
  latticeUnit,
  lineWeights,
  platform,
  platformCorner,
  platformMargin,
  platformSteps,
} from "@pcx-agency/design-system/illustration";
import type { ColorFamily } from "@pcx-agency/design-system/illustration";

// The numbers and words of the Illustration page, read from the rules of the package, so the
// page says what the drawings do.

// A length of the grid of the illustrations, in units, as words.
export const inUnits = function inUnits(units: number): string {
  return `${String(units)} units`;
};

const [thin = 0, strong = 0] = lineWeights;

export const illustrationFacts = [
  { term: "Style", detail: "Isometric" },
  { term: "Platform", detail: "One, the same" },
  { term: "Subject", detail: "One" },
  { term: "Brand color", detail: "One" },
  { term: "Grid unit", detail: `${String(latticeUnit)} pixels` },
  { term: "Lines", detail: `${String(thin)} and ${String(strong)} pixels` },
];

// The measures of the platform, each with its value in words.
// The steps of the platform: those of most families, and those of yellow, which takes lighter
// ones so its sides stay yellow.
const usual = platformSteps["deep-tech-purple"];
const yellow = platformSteps["innovation-yellow"];

export const platformFacts = [
  {
    term: "Size",
    detail: `${String(platform.half * 2)} by ${String(platform.half * 2)} units`,
  },
  { term: "Thickness", detail: inUnits(platform.thickness) },
  { term: "Corners", detail: `Round, ${inUnits(platformCorner)}` },
  { term: "Margin", detail: `${inUnits(platformMargin)} at least` },
  { term: "Top", detail: "A quiet step of Slate" },
  {
    term: "Hairline",
    detail: `${String(thin)} pixels, step ${String(usual.hairline)}`,
  },
  {
    term: "Left side",
    detail: `Step ${String(usual.left)}, Yellow ${String(yellow.left)}`,
  },
  {
    term: "Right side",
    detail: `Step ${String(usual.right)}, Yellow ${String(yellow.right)}`,
  },
];

// The four brand colors, by the name the Color page gives each.
export const accents: readonly { family: ColorFamily; name: string }[] = [
  { family: "deep-tech-purple", name: "Deep Tech Purple" },
  { family: "electric-blue", name: "Electric Blue" },
  { family: "digital-pink", name: "Digital Pink" },
  { family: "innovation-yellow", name: "Innovation Yellow" },
];

// The code of the small subject the page draws, as the file of the cup holds it, so a reader
// copies the code that draws the cup beside it. A test holds the two together.
export const cupCode = `import type { Drawing } from "@pcx-agency/design-system/illustration";
import {
  band,
  circle,
  handle,
  paper,
} from "@pcx-agency/design-system/illustration/parts";

// A cup of coffee: its wall in two tones of
// paper, its rim, the coffee in the accent,
// and its handle.
const wall = [paper.right, paper.left] as const;
const rim = { fill: paper.top };
const coffee = { fill: { accent: 700 } } as const;

export const cup: Drawing = {
  accent: "electric-blue",
  subject: [
    ...band(2, [-6, 0, 0], 32, 20, wall),
    circle(2, [-6, 0, 32], 20, rim),
    circle(2, [-6, 0, 32], 18, coffee),
    ...handle([14, 0, 16], 12, 8, 2),
  ],
};
`;
