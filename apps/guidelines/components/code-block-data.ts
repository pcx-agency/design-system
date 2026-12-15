// What the Code block pages say about the code theme. The shades and the ratios are read from
// the color data the package ships, never typed and never measured here.

import type { CodePiece } from "@pcx.agency/design-system/code-theme";
import { color } from "@pcx.agency/design-system/color";

import { inWords } from "./opening-facts";

// The nine pieces of the code theme, each with the shade it takes in the dark theme and in the
// light theme, and the ratio it reaches on the ground of each.
export const themePieces = color.code;

export type ThemePiece = (typeof themePieces)[number];

// A ratio as the words a page writes it in: the whole number under it, as no odd number
// stands in digits.
export const ratioInWords = function ratioInWords(ratio: number): string {
  return `${inWords(Math.floor(ratio)).toLowerCase()} to one`;
};

// What each piece colors, in plain words.
export const piecesDescribed: Record<CodePiece["role"], string> = {
  "code-text": "Names of variables and anything the theme doesn't name.",
  "code-comment": "Comments, which stay quiet beside the code.",
  "code-punctuation": "Braces, commas, operators and the brackets of a tag.",
  "code-keyword": "Words of the language, such as import, export and const.",
  "code-string": "Text in quotes, and text in a template.",
  "code-function": "The name of a function where it is made or called.",
  "code-type": "Types, classes and the names of tags and components.",
  "code-property": "Properties, keys of an object and the names of attributes.",
  "code-constant": "Numbers, values such as true and null, and units.",
};
