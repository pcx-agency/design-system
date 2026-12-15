import { basename } from "node:path";
import { test } from "node:test";

import {
  codeFiles,
  touchesCode,
  noBreach,
  sourceFiles,
  wordsOf,
  type Piece,
} from "./website.ts";

// The words a person reads hold none of the words the owner of the brand refuses. The text is
// every string and every text between tags of the files of the pages, but the values of the
// attributes that hold code (see `website.ts`), the names of modules and types, and the keys of
// objects. A word joined to code, such as `data-state` or `sitemap.xml`, is code too. What
// this can't see: words that a page builds from pieces at run time, and words a part of the
// design system shows by itself. A string of code that is not the value of an attribute, such
// as a class stored in a constant or the script of the layout, is read as text, so a refused
// word in it fails too. This file is the one place that types the refused words, to refuse
// them.

// Each refused word, with what to write in its place.
const wordsRefused: readonly { word: RegExp; instead: string }[] = [
  {
    word: /homepages?/i,
    instead: 'write "Home" for the page, "home page" in a sentence',
  },
  { word: /sitemaps?/i, instead: 'write "page list"' },
  { word: /wireframes?/i, instead: 'write "layout"' },
  { word: /subtitles?/i, instead: 'write "sub-title"' },
  { word: /subheadings?/i, instead: 'write "sub-heading"' },
  {
    word: /dropdowns?/i,
    instead: "name the part, such as the Menu or the Select",
  },
  { word: /submenus?/i, instead: 'write "inner menu"' },
  { word: /checkbox(?:es)?/i, instead: 'write "check box"' },
  { word: /breadcrumbs?/i, instead: 'the part is the "Trail"' },
  { word: /textareas?|text areas?/i, instead: 'write "multi-line input"' },
  { word: /popovers?/i, instead: 'the part is the "Pop-up"' },
  { word: /tooltips?/i, instead: 'the part is the "Hint"' },
  { word: /sites?/i, instead: 'write "website"' },
  { word: /cannot|can not/i, instead: `write "can't"` },
  {
    word: /renam(?:e|es|ed|ing)/i,
    instead: "no example renames a thing, so show another action",
  },
  { word: /figma/i, instead: "the team designs in code, so leave it out" },
  {
    word: /passwords?/i,
    instead: "no example asks for a password, so show another field",
  },
  {
    word: /work email/i,
    instead: "use the shared address of project-story.ts",
  },
  { word: /e\.g\./i, instead: 'write "for example"' },
  { word: /etc\./i, instead: "name the things, or reword" },
  { word: /info/i, instead: 'write "information", or reword' },
  { word: /uprights?/i, instead: 'write "vertical"' },
];

// Refused words that stand today, each with its file, its word and its reason. Each is an open
// point, held here so that no other one comes in.
const knownWords: readonly { file: string; word: string; reason: string }[] =
  [];

const isKnown = function isKnown(file: string, found: string): boolean {
  return knownWords.some(
    (known) => known.file === file && known.word === found.toLowerCase(),
  );
};

// Each match of a pattern in the words of a piece, when it stands as a word of its own.
const wordsFound = function wordsFound(piece: Piece, pattern: RegExp) {
  const global = new RegExp(
    String.raw`(?<![\w-])(?:${pattern.source})(?![\w])`,
    `${pattern.flags}g`,
  );
  return [...piece.text.matchAll(global)].filter(
    (match) =>
      !touchesCode(piece.text, match.index, match.index + match[0].length),
  );
};

const words = codeFiles.flatMap(wordsOf);

test("no page holds a refused word", () => {
  noBreach(
    words.flatMap((piece) =>
      wordsRefused.flatMap(({ word, instead }) =>
        wordsFound(piece, word)
          .filter(([found]) => !isKnown(piece.file, found))
          .map(
            ([found]) =>
              `${piece.file}:${piece.line}: "${found}" is a refused word in "${piece.text}". In its place, ${instead}.`,
          ),
      ),
    ),
  );
});

test("every refused word on the list of known ones still stands", () => {
  noBreach(
    knownWords
      .filter(
        ({ file, word }) =>
          !words.some(
            (piece) =>
              piece.file === file &&
              wordsFound(piece, new RegExp(word, "i")).length > 0,
          ),
      )
      .map(
        ({ file, word }) =>
          `${file}: "${word}" is gone from it. Take it out of knownWords in tests/source/words.test.ts.`,
      ),
  );
});

// Next names the file that writes `sitemap.xml` itself, so that name is code.
test("no name of a file holds a refused word", () => {
  noBreach(
    sourceFiles
      .filter((file) => !/^app\/sitemap\.tsx?$/.test(file))
      .flatMap((file) =>
        wordsRefused
          .filter(({ word }) =>
            new RegExp(
              String.raw`(?:^|[-.])(?:${word.source})(?:[-.]|$)`,
              "i",
            ).test(basename(file)),
          )
          .map(
            ({ instead }) =>
              `${file}: the name of the file holds a refused word. Give the file another name: ${instead}.`,
          ),
      ),
  );
});

test('"ID" stands in capitals', () => {
  noBreach(
    words.flatMap((piece) =>
      wordsFound(piece, /(?:id|Id|iD)s?/).map(
        ([found]) =>
          `${piece.file}:${piece.line}: "${found}" in "${piece.text}". Write "ID" in capitals.`,
      ),
    ),
  );
});

test('"ShadCN" and "PNPM" are written exactly so', () => {
  noBreach(
    words.flatMap((piece) =>
      [
        { word: /shadcn/i, name: "ShadCN" },
        { word: /pnpm/i, name: "PNPM" },
      ].flatMap(({ word, name }) =>
        wordsFound(piece, word)
          .filter(([found]) => found !== name)
          .map(
            ([found]) =>
              `${piece.file}:${piece.line}: "${found}" in "${piece.text}". Write "${name}".`,
          ),
      ),
    ),
  );
});

// The months, so the day of a date is known as a date.
const months =
  /^(?:January|February|March|April|May|June|July|August|September|October|November|December)$/;

// A number a person reads ends in an even digit or in 5. It is judged as a whole, by its last
// digit, as the owner ruled on 2026-12-13, so 3.2, 0.75 and 15 are fine and a lone three is
// not. A version of a model, such as 5.5, is a number like any other. Only a word made of digits
// alone, or of an amount in dollars, is a number here: a word with letters or brackets, such
// as `44px` or `repeat(3,auto)`, is code, and a word with two dots is a version. A day next to
// the name of a month is a date, and the page numbers of the Pagination are exempt. What this
// can't see: a number a page reads from the measures or the tokens at run time, which is most
// of them, and a year with no month beside it, which it takes for a number.
const numbersAgainstRule = function numbersAgainstRule(piece: Piece): string[] {
  if (basename(piece.file).startsWith("pagination-")) {
    return [];
  }
  const tokens = piece.text.split(/\s+/);
  return tokens.flatMap((token, index) => {
    const bare = token.replace(/^[("'$]+/, "").replace(/[.,;:!?)"']+$/, "");
    const isNumber = /^\d{1,3}(?:,\d{3})+$|^\d+(?:\.\d+)?$/.test(bare);
    const isDate =
      months.test(tokens[index - 1] ?? "") ||
      months.test((tokens[index + 1] ?? "").replace(/[.,;:]$/, ""));
    if (!isNumber || isDate) {
      return [];
    }
    return /[024568]$/.test(bare) ? [] : [bare];
  });
};

test("a number in digits ends in an even digit or 5, judged as a whole", () => {
  noBreach(
    words.flatMap((piece) =>
      numbersAgainstRule(piece).map(
        (number) =>
          `${piece.file}:${piece.line}: "${number}" in "${piece.text}". Write an odd number in words, or reword.`,
      ),
    ),
  );
});
