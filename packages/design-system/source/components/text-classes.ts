// What the parts share of their words, as classes. The label style has no case of its own,
// because a part also sets a label in its own case, such as the count of a small avatar. A
// label set in capitals reads it from here, so every such label is one and the same.
export const textClasses = {
  // A label in capitals: a badge, the head of a column, the name of a group of rows.
  capitals: "text-label uppercase",
  // A link in running words: semi-bold, underlined in the strong line, which turns to the
  // highlight color under the pointer.
  link: "font-semi-bold text-ink underline decoration-strong-line underline-offset-4 transition-colors duration-motion hover:decoration-highlight",
} as const;
