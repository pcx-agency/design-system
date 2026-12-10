// What the parts share of their words, as classes. The label style has no case of its own,
// because a part also sets a label in its own case, such as the count of a small avatar. A
// label set in capitals reads it from here, so every such label is one and the same.
export const textClasses = {
  // A label in capitals: a badge, the head of a column, the name of a group of rows.
  capitals: "text-label uppercase",
} as const;
