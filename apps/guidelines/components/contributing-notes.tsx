import { Fragment } from "react";

import { contactAddress } from "./contact";
import {
  ChangesetFigure,
  ChecksFigure,
  PartFilesFigure,
  FigureForChange,
  WhoFigure,
} from "./contributing-figures";
import type { NoteSectionData } from "./note-blocks";
import { FigureRows, NoteOpening } from "./note-opening";
import { Highlight } from "./opening";

const facts = [
  { term: "Open to", detail: "The team" },
  { term: "Outside", detail: "Email" },
  { term: "Start", detail: "ShadCN" },
  { term: "Per pull request", detail: "One part" },
  { term: "Checks", detail: "All pass" },
  { term: "Release notes", detail: "ChangeSets" },
];

// The figure: the way of one part, from the command to the pull request.
const ladder = [
  "Add it with ShadCN",
  "Move it onto the tokens",
  "Test it, and give it a page",
  "Pass every check",
  "One pull request",
];

export const ContributingOpening = function ContributingOpening() {
  return (
    <NoteOpening
      title="Contributing"
      lead={
        <Fragment>
          Only the team opens issues and pull requests. A part comes in{" "}
          <Highlight>one pull request at a time</Highlight>, through the same
          checks every time.
        </Fragment>
      }
      facts={facts}
      caption="The way of one part"
      figure={<FigureRows rows={ladder} />}
    />
  );
};

export const contributingSections: readonly NoteSectionData[] = [
  {
    id: "who",
    title: "Who contributes",
    text: "The same holds in every repository of PCX.",
    figure: {
      caption:
        "Who opens issues and pull requests, and where everyone else writes",
      content: <WhoFigure />,
    },
    blocks: [
      {
        kind: "rows",
        rows: [
          {
            term: "The team",
            detail:
              "Opens issues and pull requests. Each pull request says what the review found.",
          },
          {
            term: "Everyone else",
            detail: `Writes to the owner at ${contactAddress}, the address the foot of every page gives. A question, a fault or an idea is read there.`,
          },
        ],
      },
    ],
  },
  {
    id: "adding-a-part",
    title: "Adding a part",
    text: "A part starts from ShadCN where ShadCN has one, and ends on the tokens of PCX.",
    figure: {
      caption: "The files one part is made of, here the Badge",
      content: <PartFilesFigure />,
    },
    blocks: [
      {
        kind: "steps",
        rows: [
          {
            term: "Start with the ShadCN CLI",
            detail:
              "From the package folder, run `dlx shadcn@latest add <name> -c .` with PNPM. The settings it reads are in `components.json`.",
          },
          {
            term: "Move it onto the system",
            detail:
              "Color roles in place of ShadCN's colors, the text styles, the corners, full words in names, and `classNames` from `source/class-names.ts` to join classes. An icon comes from Lucide through `source/components/icons.tsx`, never from `lucide-react` itself.",
          },
          {
            term: "Share the button's properties",
            detail:
              "`variant`, `color` and `size`, the focus outline, the touch target and the disabled look, where the part can follow them. Where it can't, its comment says why.",
          },
          {
            term: "Write its numbers and its test",
            detail:
              "The numbers the page shows live in `source/components/<part>-measures.ts`. A test in `tests/` holds the classes of the part to them.",
          },
          {
            term: "Give it a page",
            detail:
              "At `apps/guidelines/app/components/<part>/page.tsx`, with its pieces in `apps/guidelines/components/<part>-*.tsx`. Name the part in `parts.ts`.",
          },
        ],
      },
      {
        kind: "text",
        heading: "Bring nothing else",
        text: "Tailwind Plus and Catalyst are studied for their design only. Their license doesn't allow their code, or code derived from it, in a library, so none of it goes into the package.",
      },
    ],
  },
  {
    id: "checks",
    title: "Checks",
    text: "Every pull request runs the same checks, and a part passes them on its own.",
    figure: {
      caption:
        "The scripts a change passes, in the order the check script runs them, with the time of each",
      content: <ChecksFigure />,
    },
    blocks: [
      {
        kind: "rows",
        rows: [
          {
            term: "Run it before you push",
            detail:
              "Run the `check` script with PNPM before you push. It runs the six scripts above in their order, and stops at the first that fails.",
          },
          {
            term: "The house rules",
            detail:
              "`tests/parts.test.ts` holds every component file: no gradient, no glow, no shadow, no typed color, no typed font, and no icon library outside `icons.tsx`.",
          },
          {
            term: "In the pull request",
            detail:
              "The `checks` workflow runs the project checks, then the PCX checks for stray files, the writing rules and the numbers.",
          },
        ],
      },
    ],
  },
  {
    id: "pull-requests",
    title: "Pull requests",
    text: 'One part per pull request, titled "Type: summary".',
    figure: {
      caption:
        "One pull request: its title, its labels, its body with the Review line, and its checks",
      content: <FigureForChange />,
    },
    blocks: [
      {
        kind: "rows",
        rows: [
          {
            term: "One part",
            detail:
              "A shared piece that isn't a part gets a pull request of its own.",
          },
          {
            term: "The message",
            detail:
              '"Type: summary", with a type of New, Update, Fix, Docs, Chore, Refactor, Test, Style, Performance, Build, Release or Revert.',
          },
          {
            term: "The merge",
            detail:
              "GitHub's default: a merge commit, with its own title and message.",
          },
        ],
      },
    ],
  },
  {
    id: "changesets",
    title: "ChangeSets",
    text: "A change a project can see comes with a note, written when the change is made.",
    figure: {
      caption:
        "A real ChangeSet of the PCX checks package, and the release and change log it made",
      content: <ChangesetFigure />,
    },
    blocks: [
      {
        kind: "rules",
        rules: [
          "A pull request that changes what a project sees adds one ChangeSet, in the folder `.changeset/`.",
          "The ChangeSet names the package, the kind of change and a sentence for the person who reads the release.",
          "The kind decides the version, as the Migration page describes.",
          "A breaking change also carries its migration note, as the Migration page describes.",
        ],
      },
    ],
  },
];
