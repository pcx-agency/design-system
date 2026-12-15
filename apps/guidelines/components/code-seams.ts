// A word of a code longer than this many letters may not fit the narrowest row, so it may break
// at a seam. A shorter word never breaks.
export const longestWhole = 24;

// The letters that open and close a bracket.
const opening = "([{";
const closing = ")]}";

// The parts of one word of a code, for a phone. A part ends after a seam of the word: the colon
// of a variant, as in `hover:`, or a slash before a word, as in an address. A part may hold
// finer pieces, each ending after the colon of a type hint inside brackets, as in `(color:`,
// which break only where the part alone is wider than its row. A hyphen is never a seam, and
// a closing tag keeps its slash.
export const seamParts = function seamParts(word: string): string[][] {
  if (word.length <= longestWhole) return [[word]];
  const parts: string[][] = [];
  const openings: number[] = [];
  let pieces: string[] = [];
  let start = 0;
  for (let place = 0; place < word.length; place += 1) {
    const letter = word.charAt(place);
    const next = word.charAt(place + 1);
    const isBeforeWord = /[a-z]/i.test(next);
    if (opening.includes(letter)) openings.push(place);
    if (closing.includes(letter)) openings.pop();
    const isOutside = openings.length === 0;
    const isVariant = isOutside && letter === ":" && place > 0 && isBeforeWord;
    const isAddress =
      isOutside &&
      letter === "/" &&
      word.charAt(place - 1) !== "<" &&
      isBeforeWord;
    const hint = isOutside ? "" : word.slice((openings.at(-1) ?? 0) + 1, place);
    const isTypeHint =
      letter === ":" && /^[a-z]+(?:-[a-z]+)*$/i.test(hint) && next !== "";
    if (isVariant || isAddress || isTypeHint) {
      pieces.push(word.slice(start, place + 1));
      start = place + 1;
    }
    if (isVariant || isAddress) {
      parts.push(pieces);
      pieces = [];
    }
  }
  pieces.push(word.slice(start));
  parts.push(pieces);
  return parts;
};
