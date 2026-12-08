import { test } from "node:test";

import { projectPeople } from "../../components/project-people.ts";
import { projectStory } from "../../components/project-story.ts";

import { codeFiles, noBreach, piecesOf, wordsOf } from "./website.ts";

// Every example tells the one story of the sample project. Its projects and its address are
// typed in `project-story.ts` only, and its people in `project-people.ts` only, so a page that
// needs them reads them from there and never makes up its own.

const storyFile = "components/project-story.ts";
const peopleFile = "components/project-people.ts";

// Each word of the names of the people, so a first name alone is found too.
const peopleNames = [
  ...new Set(projectPeople.flatMap(({ name }) => name.split(" "))),
];

// An email address, a part before an at sign and a domain after it. Names and addresses are
// looked for in every string, the values of attributes included, such as a link to write to.
const address = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g;

test("no file names a person of the sample project but the file of the people", () => {
  noBreach(
    codeFiles
      .filter((file) => file !== peopleFile)
      .flatMap(piecesOf)
      .flatMap(({ file, line, text }) =>
        peopleNames
          .filter((name) => new RegExp(`\\b${name}\\b`).test(text))
          .map(
            (name) =>
              `${file}:${line}: "${name}" is typed here. Import ownerName, editorName or nextEditorName from ${peopleFile}.`,
          ),
      ),
  );
});

test("no file types an email address but the file of the story", () => {
  noBreach(
    codeFiles
      .filter((file) => file !== storyFile)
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
        projectStory.search.projects
          .filter((project) => text.includes(project))
          .map(
            (project) =>
              `${file}:${line}: the project "${project}" is typed here. Read it from ${storyFile}.`,
          ),
      ),
  );
});
