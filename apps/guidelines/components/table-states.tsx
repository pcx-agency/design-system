"use client";

import { Check } from "@pcx-agency/design-system/components/check";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHeader,
  TableHeading,
  TableRow,
} from "@pcx-agency/design-system/components/table";

import { CopyButton } from "./copy-button";
import { Section } from "./section";
import { PersonInCell, StateInCell, TwoLines } from "./table-cells";
import {
  captions,
  columnWords,
  pagesForTable,
  tableStates,
} from "./table-data";

// The rows of the picture, in the order of the page name, as the sorted heading says.
const rows = [...pagesForTable].sort((first, second) =>
  first.name.localeCompare(second.name),
);

// What the pointer and the keyboard would set, as classes, so each state shows without either.
// The row under the pointer takes the wash of the ink that the part gives it; the heading in
// focus takes the outline of the button inside its sort button. Every class is written out in
// full, so Tailwind finds it.
const hoverHeld = "bg-ink/6";
const focusHeld =
  "[&_[data-slot=table-sort]]:outline-(length:--line-strong) [&_[data-slot=table-sort]]:-outline-offset-2";

// One table of the pages of the Studio website, held in every state at once: two rows at rest,
// one under the pointer and one selected, a column sorted and a heading in focus. It is a
// picture, so it is inert: it takes no press and no focus, and a screen reader passes it by.
// Each state is named under it, with the place of the table that shows it. The name, the words
// and the code of a state stand on one middle line, as in every list of the website.
export const TableStates = function TableStates() {
  return (
    <Section
      id="states"
      title="States"
      text="One table of the pages of the website, held in each state at once, with the name of each state under it.">
      <div inert aria-hidden className="w-full min-w-0">
        <Table>
          <TableCaption className="sr-only">{captions.states}</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHeading className="w-px">
                <Check aria-label="Select every page" indeterminate />
              </TableHeading>
              <TableHeading
                className="w-full"
                sort="ascending"
                onSort={() => undefined}>
                {columnWords.page}
              </TableHeading>
              <TableHeading>{columnWords.state}</TableHeading>
              <TableHeading>{columnWords.editor}</TableHeading>
              <TableHeading
                className={focusHeld}
                sort="none"
                onSort={() => undefined}>
                {columnWords.changed}
              </TableHeading>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((page) => (
              <TableRow
                key={page.key}
                isSelected={page.key === "about"}
                className={page.key === "pricing" ? hoverHeld : undefined}>
                <TableCell className="w-px">
                  <Check
                    aria-label={`Select ${page.name}`}
                    checked={page.key === "about"}
                  />
                </TableCell>
                <TableHeading scope="row">
                  <TwoLines name={page.name} line={page.line} />
                </TableHeading>
                <TableCell>
                  <StateInCell state={page.state} />
                </TableCell>
                <TableCell>
                  <PersonInCell person={page.editor} />
                </TableCell>
                <TableCell>{page.changed}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <ul className="mt-10 dash-between dash-top">
        {tableStates.map((state) => (
          <li
            key={state.key}
            className="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)_auto] items-center gap-x-8 gap-y-1 py-5 last:pb-0 max-narrow:grid-cols-1">
            <h3 className="text-heading text-ink">{state.name}</h3>
            <p className="text-body text-pretty text-muted-ink">
              {state.description}
            </p>
            <div className="flex max-narrow:-ml-2">
              <CopyButton code={state.code} align="right" />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};
