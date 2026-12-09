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
import { useState } from "react";

import { inWords } from "./opening-facts";
import { Readout } from "./readout";
import { ScreenHead } from "./screen";
import { Section } from "./section";
import { PersonInCell, StateInCell, TwoLines } from "./table-cells";
import {
  captions,
  columnWords,
  pagesForTable,
  selectionWords,
} from "./table-data";
import { isPressOnRow, keysWith } from "./table-press";

const every = pagesForTable.map((page) => page.key);

// The count of pages, in words.
const pagesInWords = function pagesInWords(count: number): string {
  if (count === 0) {
    return "None";
  }
  return `${inWords(count)} ${count === 1 ? "page" : "pages"}`;
};

// The pages of the Studio website with a check box at the start of each row, and one in the head
// that selects them all, indeterminate while only some are selected. A press anywhere on a row
// does what its check box does, so the row answers the pointer, and the keyboard reaches the
// same through the box. A selected row takes the wash, and its box says the same in words, as a
// table has no `aria-selected` for a row. The count is read out beside the table.
export const TableSelection = function TableSelection() {
  const [keys, setKeys] = useState<readonly string[]>(["pricing"]);
  const isEvery = keys.length === every.length;
  const change = function change(key: string, isOn: boolean) {
    setKeys(keysWith(every, keys, key, isOn));
  };

  return (
    <Section
      id="selection"
      title="Selection"
      text="A check box at the start of a row selects it, and so does a press on the row. A selected row takes a wash of Electric Blue."
      head={
        <Readout label={selectionWords.label} className="mt-7">
          {pagesInWords(keys.length)}
        </Readout>
      }>
      <ScreenHead title={selectionWords.title} text={selectionWords.line} />
      <Table>
        <TableCaption className="sr-only">{captions.selection}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHeading className="w-px">
              <Check
                aria-label={selectionWords.all}
                checked={isEvery}
                indeterminate={keys.length > 0 && !isEvery}
                onCheckedChange={(isOn) => setKeys(isOn ? every : [])}
              />
            </TableHeading>
            <TableHeading className="w-full">{columnWords.page}</TableHeading>
            <TableHeading>{columnWords.state}</TableHeading>
            <TableHeading>{columnWords.editor}</TableHeading>
            <TableHeading>{columnWords.changed}</TableHeading>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pagesForTable.map((page) => {
            const isSelected = keys.includes(page.key);
            return (
              <TableRow
                key={page.key}
                isSelected={isSelected}
                onClick={(event) => {
                  if (isPressOnRow(event)) {
                    change(page.key, !isSelected);
                  }
                }}>
                <TableCell className="w-px">
                  <Check
                    aria-label={`Select ${page.name}`}
                    checked={isSelected}
                    onCheckedChange={(isOn) => change(page.key, isOn)}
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
            );
          })}
        </TableBody>
      </Table>
    </Section>
  );
};
