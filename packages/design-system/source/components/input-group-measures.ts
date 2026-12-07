// What the Input group measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in
// its classes, and a test holds the two together, so a number here that the component no
// longer draws fails `pnpm test`. Sizes are in pixels and times in milliseconds.
export const inputGroupMeasures = {
  // The unit of space, which the classes of the group count in.
  unit: 4,
  // The heights of the group, which are the heights of the button.
  heights: { small: 32, default: 40, large: 48 },
  // The size of a mark inside an add-on.
  marks: { small: 16, default: 16, large: 20 },
  // The room at the side of the group, which is the side padding of the field.
  padding: { small: 12, default: 16, large: 20 },
  // The room between the input and an add-on at its side.
  room: 8,
  // The room between a button and the edge of the line, the line included.
  buttonInset: 4,
  // The width of the line.
  line: 1,
  // The heights of a button inside the group, 8 pixels under the group.
  buttonHeights: { small: 24, default: 32, large: 40 },
  // The role of the line at rest, which is the field's.
  lineRole: "field-line",
  // How long the line takes to change color, which is the field's.
  motion: 140,
  // The count of exported parts, and of places for an add-on.
  parts: 5,
  places: 2,
} as const;
