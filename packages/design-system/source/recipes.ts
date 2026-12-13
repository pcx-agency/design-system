// The recipes for the four brand scales. This is the only place a brand code is typed.
//
// Each scale follows a reference curve of lightness, chroma and hue per step, taken from the
// shape of Tailwind's own palette. The curve is turned and stretched so the brand code lands
// exactly on its anchor step. A step whose curve value looks wrong gets a hand override.

export const steps = [
  50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950,
] as const;

export type Step = (typeof steps)[number];

export type Curve = {
  // Lightness from zero to one. The anchor step holds null: the brand code sets it.
  lightness: readonly (number | null)[];
  chroma: readonly number[];
  hue: readonly number[];
};

export type Recipe = {
  key: string;
  name: string;
  code: string;
  anchor: Step;
  rank: string;
  role: string;
  curve: Curve;
  // A hex code per step, used instead of the curve. Empty while the curve holds.
  overrides: Partial<Record<Step, string>>;
};

export const recipes: readonly Recipe[] = [
  {
    key: "deep-tech-purple",
    name: "Deep Tech Purple",
    code: "#2E1A72",
    anchor: 900,
    rank: "Primary",
    role: "Brand fields",
    // prettier-ignore
    curve: {
      lightness: [0.972, 0.94, 0.885, 0.805, 0.705, 0.62, 0.54, 0.455, 0.385, null, 0.215],
      chroma:    [0.018, 0.034, 0.065, 0.115, 0.182, 0.232, 0.262, 0.24, 0.195, 0.144, 0.08],
      hue:       [272.2, 272.8, 274.0, 274.8, 276.8, 277.2, 277.2, 277.2, 277.4, 278.8, 281.2],
    },
    overrides: {},
  },
  {
    key: "electric-blue",
    name: "Electric Blue",
    code: "#1F8BFF",
    anchor: 500,
    rank: "Primary",
    role: "Actions and links",
    // prettier-ignore
    curve: {
      lightness: [0.98, 0.935, 0.885, 0.815, 0.725, null, 0.56, 0.5, 0.425, 0.375, 0.28],
      chroma:    [0.014, 0.032, 0.06, 0.105, 0.165, 0.214, 0.245, 0.242, 0.198, 0.146, 0.092],
      hue:       [254.6, 255.6, 254.0, 251.8, 254.6, 259.8, 262.8, 264.4, 265.6, 265.5, 267.8],
    },
    overrides: {},
  },
  {
    key: "digital-pink",
    name: "Digital Pink",
    code: "#FF4FA3",
    anchor: 400,
    rank: "Secondary",
    role: "Highlights",
    // prettier-ignore
    curve: {
      lightness: [0.972, 0.948, 0.898, 0.825, null, 0.635, 0.575, 0.52, 0.45, 0.4, 0.28],
      chroma:    [0.014, 0.028, 0.062, 0.12, 0.202, 0.24, 0.248, 0.222, 0.188, 0.152, 0.108],
      hue:       [343.2, 342.4, 343.2, 346.0, 349.8, 354.4, 360.6, 364.0, 363.8, 362.4, 363.8],
    },
    overrides: {},
  },
  {
    key: "innovation-yellow",
    name: "Innovation Yellow",
    code: "#FFD84D",
    anchor: 300,
    rank: "Accent",
    role: "One accent per view",
    // prettier-ignore
    curve: {
      lightness: [0.988, 0.972, 0.945, null, 0.845, 0.78, 0.68, 0.555, 0.475, 0.42, 0.285],
      chroma:    [0.026, 0.072, 0.128, 0.182, 0.198, 0.184, 0.162, 0.135, 0.114, 0.095, 0.066],
      hue:       [102.2, 103.2, 101.5, 98.0, 92.0, 86.0, 75.8, 66.4, 62.0, 57.8, 53.8],
    },
    overrides: {},
  },
];
