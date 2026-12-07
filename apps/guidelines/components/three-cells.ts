// Three cells side by side, each a part with its name under it. Below the narrow width they
// stand one under another.
export const threeCells = "grid grid-cols-3 max-narrow:grid-cols-1";

// Lines between the cells: three columns, then one below the narrow width.
export const bordersBetween = [
  "",
  "border-l max-narrow:border-t max-narrow:border-l-0",
  "border-l max-narrow:border-t max-narrow:border-l-0",
];

// One of the three cells, with the room of a section body around what it holds.
export const cell = "border-line px-frame-padding py-14 max-tablet:py-9";
