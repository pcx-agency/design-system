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
      lightness: [0.972, 0.94, 0.885, 0.805, 0.705, 0.61, 0.53, 0.455, 0.385, null, 0.215],
      chroma:    [0.018, 0.034, 0.065, 0.115, 0.182, 0.233, 0.262, 0.24, 0.195, 0.144, 0.09],
      hue:       [272.3, 272.8, 274.0, 274.7, 276.9, 277.1, 277.0, 277.0, 277.4, 278.7, 281.3],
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
      lightness: [0.97, 0.935, 0.885, 0.815, 0.725, null, 0.56, 0.49, 0.425, 0.375, 0.28],
      chroma:    [0.014, 0.032, 0.059, 0.105, 0.165, 0.214, 0.245, 0.243, 0.199, 0.146, 0.091],
      hue:       [254.6, 255.6, 254.1, 251.8, 254.6, 259.8, 262.9, 264.4, 265.6, 265.5, 267.9],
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
      lightness: [0.972, 0.948, 0.9, 0.825, null, 0.635, 0.575, 0.51, 0.45, 0.4, 0.28],
      chroma:    [0.014, 0.028, 0.061, 0.12, 0.202, 0.241, 0.249, 0.223, 0.187, 0.153, 0.109],
      hue:       [343.2, 342.3, 343.2, 346.0, 349.8, 354.3, 360.6, 364.0, 363.8, 362.4, 363.9],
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
      lightness: [0.987, 0.973, 0.945, null, 0.845, 0.79, 0.68, 0.555, 0.475, 0.42, 0.285],
      chroma:    [0.026, 0.071, 0.129, 0.182, 0.199, 0.184, 0.162, 0.135, 0.114, 0.095, 0.066],
      hue:       [102.2, 103.2, 101.5, 98.1, 91.9, 86.0, 75.8, 66.4, 61.9, 57.7, 53.8],
    },
    overrides: {},
  },
];
