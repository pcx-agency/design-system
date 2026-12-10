// A piece of a rule: words, or a code name, such as a prop or an attribute.
export type RulePiece = { text: string; isCode: boolean };

// A rule marks a code name with a backtick at each end. The text splits at every backtick, so
// what stands between the first and the second, the third and the fourth, and so on, is code.
// An empty piece, before a rule that starts with code or after one that ends with it, is left out.
export const rulePieces = function rulePieces(rule: string): RulePiece[] {
  return rule
    .split("`")
    .map((text, index) => ({ text, isCode: index % 2 === 1 }))
    .filter((piece) => piece.text !== "");
};
