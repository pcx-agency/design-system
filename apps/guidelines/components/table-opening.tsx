import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHeader,
  TableHeading,
  TableRow,
} from "@pcx.agency/design-system/components/table";
import { tableMeasures as measures } from "@pcx.agency/design-system/measures/table";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { PersonInCell, StateInCell } from "./table-cells";
import { captions, columnWords, teamForTable } from "./table-data";

const { parts, row, gap, wash } = measures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "None" },
  { term: "Row", detail: `${row.height}px` },
  { term: "Columns", detail: `${gap}px` },
  { term: "Selected", detail: `${wash}%` },
];

// The figure holds the team: each person with the avatar, the name over the role, and the state
// as a badge at the end. On a phone the table takes a little of the room around it, and on the
// narrowest one it leaves the avatars out, so both columns are always whole. It is a picture:
// inert, so its headings leave the outline of the page, and the caption of the figure names it.
export const TableOpening = function TableOpening() {
  return (
    <Opening
      title="Table"
      lead={
        <Fragment>
          <Highlight>Rows and columns of facts</Highlight>, in a real table: a
          name with weight at the start of each row, the parts of the system in
          its cells, and lines that part the rows.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The team, as a table">
          <div
            inert
            className="w-md max-w-full max-phone:-mx-2 max-phone:w-auto max-phone:max-w-none max-compact:[&_[data-slot=avatar]]:hidden">
            <Table>
              <TableCaption className="sr-only">
                {captions.opening}
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHeading className="w-full">
                    {columnWords.person}
                  </TableHeading>
                  <TableHeading>{columnWords.state}</TableHeading>
                </TableRow>
              </TableHeader>
              <TableBody>
                {teamForTable.map((member) => (
                  <TableRow key={member.person.name}>
                    <TableHeading scope="row">
                      <PersonInCell
                        person={member.person}
                        line={member.person.role}
                      />
                    </TableHeading>
                    <TableCell>
                      <StateInCell state={member.state} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </PartFigure>
      }
    />
  );
};
