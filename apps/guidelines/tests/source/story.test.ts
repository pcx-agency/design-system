import { strict as assert } from "node:assert";
import { test } from "node:test";

import {
  pastProjects,
  projectPeople,
  storyCounts,
  storyProjects,
  studioHistory,
} from "../../components/project-story.ts";

import {
  codeFiles,
  noBreach,
  piecesOf,
  sourceText,
  wordsOf,
} from "./website.ts";

// Every example tells the one story of the sample project. Its projects, its people and its
// address are typed in `project-story.ts` only, so a page that needs them reads them from there
// and never makes up its own.

const storyFile = "components/project-story.ts";
// The people of PCX itself, for the page that tells its story. Its names are real, not those of
// the sample project, and it is the one other file that may type them.
const pcxPeopleFile = "components/pcx-people.ts";

// Each word of the names of the people, so a first name alone is found too.
const peopleNames = [
  ...new Set(projectPeople.flatMap(({ name }) => name.split(" "))),
];

// The names of every project of the story: the ones the team runs and the ones it handed over.
const storyNames = [
  ...Object.values(storyProjects),
  ...Object.values(pastProjects),
].map(({ name }) => name);

// The files that say most of what a page says: its data and its rules.
const pageFiles = codeFiles.filter(
  (file) => file.endsWith("-data.ts") || file.endsWith("-rules.tsx"),
);

// A count in words or in digits, then the projects or the pages it counts, such as "Four
// projects" or "the six projects". A count read from the story stands as a value instead.
const countWords =
  "one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|\\d+";
const countTyped = new RegExp(
  `\\b(?:${countWords}) (?:\\w+ )?(?:projects|pages)\\b`,
  "gi",
);

// The day each project the team runs is due, such as "June 12", and each step of the history
// of the Studio website. A page that names one reads it from the story.
const storyDays = Object.values(storyProjects).map(({ due }) => due);
const storySteps = studioHistory.map(({ change }) => change);

// The names of the people, as code names them, and a person set by hand as the lead of a
// project, or put beside the day a project of the story is due.
const personCode =
  "ownerName|editorName|nextEditorName|owner|editor|nextEditor";
const leadsByHand = new RegExp(
  `\\blead: (?:${personCode})\\b|\\$\\{(?:${personCode})(?:\\.name)?\\}, due \\$\\{\\w+\\.due\\}`,
  "g",
);

// An email address, a part before an at sign and a domain after it. Names and addresses are
// looked for in every string, the values of attributes included, such as a link to write to.
const address = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g;
// The one real address the pages show, where a person writes to PCX, as the owner decided. Its
// file is the only other one that may type an address.
const contactFile = "components/contact.ts";

test("no file names a person of the sample project but the file of the people", () => {
  noBreach(
    codeFiles
      .filter((file) => file !== storyFile && file !== pcxPeopleFile)
      .flatMap(piecesOf)
      .flatMap(({ file, line, text }) =>
        peopleNames
          .filter((name) => new RegExp(`\\b${name}\\b`).test(text))
          .map(
            (name) =>
              `${file}:${line}: "${name}" is typed here. Import ownerName, editorName or nextEditorName from ${storyFile}.`,
          ),
      ),
  );
});

test("no file types an email address but the file of the story and of the contact", () => {
  noBreach(
    codeFiles
      .filter((file) => file !== storyFile && file !== contactFile)
      .flatMap(piecesOf)
      .flatMap(({ file, line, text }) =>
        [...text.matchAll(address)].map(
          ([found]) =>
            `${file}:${line}: the address "${found}" is typed here. Read projectStory.contact from ${storyFile}.`,
        ),
      ),
  );
});

test("no file types a project of the sample story but the file of the story", () => {
  noBreach(
    codeFiles
      .filter((file) => file !== storyFile)
      .flatMap(wordsOf)
      .flatMap(({ file, line, text }) =>
        storyNames
          .filter((project) => text.includes(project))
          .map(
            (project) =>
              `${file}:${line}: the project "${project}" is typed here. Read it from ${storyFile}.`,
          ),
      ),
  );
});

test("no data or rules file types a count of projects or of pages of the story", () => {
  noBreach(
    pageFiles
      .flatMap(wordsOf)
      .flatMap(({ file, line, text }) =>
        [...text.matchAll(countTyped)].map(
          ([found]) =>
            `${file}:${line}: "${found}" is typed here. Read the count from storyCounts, or count the list it names.`,
        ),
      ),
  );
});

test("no file types the day a project of the story is due but the file of the story", () => {
  noBreach(
    codeFiles
      .filter((file) => file !== storyFile)
      .flatMap(wordsOf)
      .flatMap(({ file, line, text }) =>
        storyDays
          .filter((day) => new RegExp(`\\b${day}\\b`).test(text))
          .map(
            (day) =>
              `${file}:${line}: the day "${day}" of the story is typed here. Read it from ${storyFile}.`,
          ),
      ),
  );
});

test("no file types a step of the history of the Studio website but the file of the story", () => {
  noBreach(
    codeFiles
      .filter((file) => file !== storyFile)
      .flatMap(wordsOf)
      .flatMap(({ file, line, text }) =>
        storySteps
          .filter((step) => text.includes(step))
          .map(
            (step) =>
              `${file}:${line}: the step "${step}" of the history is typed here. Read studioHistory from ${storyFile}.`,
          ),
      ),
  );
});

test("no file sets the lead of a project of the story by hand", () => {
  noBreach(
    codeFiles
      .filter((file) => file !== storyFile)
      .flatMap((file) =>
        sourceText(file)
          .split("\n")
          .flatMap((text, index) =>
            [...text.matchAll(leadsByHand)].map(
              ([found]) =>
                `${file}:${index + 1}: "${found}" sets a lead by hand. Read the lead of the project from ${storyFile}.`,
            ),
          ),
      ),
  );
});

test("each count of the story says its number in words", () => {
  const numbers = [
    "zero",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
    "ten",
    "eleven",
    "twelve",
    "thirteen",
    "fourteen",
    "fifteen",
    "sixteen",
  ];
  for (const count of Object.values(storyCounts)) {
    assert.equal(numbers[count.value], count.words);
  }
});
