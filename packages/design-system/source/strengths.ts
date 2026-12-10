// The strengths of a color: how much of an ink a part lays over the ground, in percent. A part
// names a strength after the slash of a color utility, as in bg-ink/quiet, which the theme
// makes from these numbers, and its measures read the same numbers here. The colors stay the
// roles and Tailwind's: only the share of each is named.

export type Strength = {
  // The share of the ink, in percent.
  percent: number;
  // Where a part takes it.
  use: string;
};

export const strengths = {
  faint: {
    percent: 6,
    use: "A row of the Side bar or of the Table under the pointer.",
  },
  quiet: {
    percent: 10,
    use: "The wash of an ink: a quiet look under the pointer, the secondary look and the soft badge at rest, the field behind a status, and a current or selected row.",
  },
  strong: {
    percent: 16,
    use: "The stronger wash: the secondary look and the soft badge under the pointer, a current row of the Side bar that is pressed, and the tile of a status in the light theme.",
  },
  line: {
    percent: 40,
    use: "The line of the outline look of the Button, the Badge and the Toggle.",
  },
} as const satisfies Record<string, Strength>;
