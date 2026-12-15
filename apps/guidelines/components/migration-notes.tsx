import { Fragment } from "react";

import { BreaksFigure, NoteFigure, VersionsFigure } from "./migration-figures";
import type { NoteSectionData } from "./note-blocks";
import { FigureRows, NoteOpening } from "./note-opening";
import { Highlight } from "./opening";

const facts = [
  { term: "Per break", detail: "One note" },
  { term: "Parts of a note", detail: "Four" },
  { term: "Written in", detail: "ChangeSets" },
  { term: "Reader", detail: "A developer" },
  { term: "Releases", detail: "Three kinds" },
  { term: "Versions end in", detail: "Even or 5" },
];

// The figure: the four parts every note holds, in order.
const parts = ["What changed", "Who it touches", "What to do", "How to check"];

export const MigrationOpening = function MigrationOpening() {
  return (
    <NoteOpening
      title="Migration"
      lead={
        <Fragment>
          Each breaking release of the package comes with a{" "}
          <Highlight>note of its own</Highlight>.
        </Fragment>
      }
      facts={facts}
      caption="What every note holds"
      figure={<FigureRows rows={parts} />}
    />
  );
};

export const migrationSections: readonly NoteSectionData[] = [
  {
    id: "what-breaks",
    title: "What breaks",
    text: "A change breaks a project when its code or its look stops working without a change of its own: a path, a prop, a token, the default of a part, or a number it reads.",
    figure: {
      caption:
        "A path, a prop, a token and a part, each with what a change to it does to a project",
      content: <BreaksFigure />,
    },
    blocks: [
      {
        kind: "text",
        heading: "What doesn't",
        text: "A new part, a new token, and a fix that makes a part match its page. These ship as minor and patch changes, with a ChangeSet and no migration note.",
      },
    ],
  },
  {
    id: "the-note",
    title: "The note",
    text: "One note for each breaking release, written as a ChangeSet when the change is made.",
    figure: {
      caption:
        "A sample major release as the change log shows it, with each of its four parts named beside it",
      content: <NoteFigure />,
    },
    blocks: [
      {
        kind: "rules",
        heading: "How it is written",
        rules: [
          "Show the old form as a removed line and the new form as an added line, in one code block.",
          "Say why in one sentence, after what changed.",
          "Name each part, token and path exactly as the package does.",
          "Write what a person sees before what the code does.",
        ],
      },
    ],
  },
  {
    id: "versions",
    title: "Versions",
    text: "The kind of each change decides the number of a release, and the numbers check holds it to the even rule.",
    figure: {
      caption:
        "Each kind of release, with a sample version going from one number to the next",
      content: <VersionsFigure />,
    },
    blocks: [
      {
        kind: "rules",
        rules: [
          "A patch moves on to the next patch that ends in 0, 2, 4, 6, 8 or 5, such as 0.3.0, 0.3.2, 0.3.4, 0.3.5 and 0.3.6. So every version of PCX ends in an even digit or 5.",
          "A minor or a major release sets the numbers after it to 0, so it ends in 0.",
        ],
      },
    ],
  },
];
