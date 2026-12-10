import { menuMeasures as measures } from "@pcx-agency/design-system/measures/menu";

// The choices of the menu of a board, which the Menu, the Menu bar and the Context menu pages
// show: what the board shows, each on or off, and how close its rows stand, one of three. They
// live here once, so the three pages show the same rows, start on the same state and change
// it the same way.

export const viewChecks = ["Grid", "Rulers"] as const;
export const densities = ["Compact", "Comfortable", "Spacious"] as const;

export type Density = (typeof densities)[number];

// What each check shows, on or off.
export type Checks = Record<string, boolean>;

// A board starts with its grid shown, its rulers hidden and the middle density.
export const startChecks: Checks = {
  [viewChecks[0]]: true,
  [viewChecks[1]]: false,
};
export const startDensity: Density = densities[1];

// What the rows of dots say on the pages of the Menu and the Menu bar, whose rows are the same.
export const dotsDescription = `Rows with a dot choose one of several. A check or a dot stands in a column of ${measures.icon} pixels at the start, so the words of every row line up.`;
