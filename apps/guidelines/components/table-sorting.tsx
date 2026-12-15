"use client";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHeader,
  TableHeading,
  TableRow,
} from "@pcx.agency/design-system/components/table";
import { useState } from "react";

import { Readout } from "./readout";
import { ScreenHead } from "./screen";
import { Section } from "./section";
import { PersonInCell, ProjectInCell } from "./table-cells";
import {
  captions,
  columnWords,
  runningProjects,
  sortingWords,
} from "./table-data";
import type { ColumnForSorting, ProjectForTable } from "./table-data";

type Order = "ascending" | "descending";
type Sorted = { column: ColumnForSorting; order: Order } | undefined;

// The projects in the order the team added them, which is no order of a column.
const added = ["coffee", "studio", "city", "clinic", "recipe", "travel"]
  .map((key) => runningProjects.find((project) => project.key === key))
  .filter((project) => project !== undefined);

// How two projects compare in a column, before the order turns it around.
const compare: Record<
  ColumnForSorting,
  (first: ProjectForTable, second: ProjectForTable) => number
> = {
  name: (first, second) => first.name.localeCompare(second.name),
  due: (first, second) => first.dueOrder - second.dueOrder,
  screens: (first, second) => first.screens - second.screens,
};

// Three columns that sort. The table keeps no order of its own: the page holds it, sorts the
// rows and tells each heading the order of its column, so `aria-sort` always says what the
// rows are in. A press on a heading sorts by it, a second turns the order around, and a third
// puts the rows back as the team added them. The order is read out beside the table.
export const TableSorting = function TableSorting() {
  const [sorted, setSorted] = useState<Sorted>(undefined);

  const rows = [...added];
  if (sorted !== undefined) {
    const sign = sorted.order === "ascending" ? 1 : -1;
    rows.sort((first, second) => sign * compare[sorted.column](first, second));
  }

  const sort = function sort(column: ColumnForSorting) {
    if (sorted?.column !== column) {
      setSorted({ column, order: "ascending" });
    } else if (sorted.order === "ascending") {
      setSorted({ column, order: "descending" });
    } else {
      setSorted(undefined);
    }
  };
  const orderOf = function orderOf(column: ColumnForSorting) {
    return sorted?.column === column ? sorted.order : "none";
  };

  return (
    <Section
      id="sorting"
      title="Sorting"
      text="A heading that sorts is a button with a mark after its words. Two quiet chevrons say it sorts, and one blue chevron says the order."
      head={
        <Readout label={sortingWords.label} className="mt-7">
          {sorted === undefined
            ? sortingWords.none
            : sortingWords.orders[sorted.column][sorted.order]}
        </Readout>
      }>
      <ScreenHead title={sortingWords.title} text={sortingWords.line} />
      <Table>
        <TableCaption className="sr-only">{captions.sorting}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHeading
              className="w-full"
              sort={orderOf("name")}
              onSort={() => sort("name")}>
              {columnWords.project}
            </TableHeading>
            <TableHeading>{columnWords.lead}</TableHeading>
            <TableHeading sort={orderOf("due")} onSort={() => sort("due")}>
              {columnWords.due}
            </TableHeading>
            <TableHeading
              isNumber
              sort={orderOf("screens")}
              onSort={() => sort("screens")}>
              {columnWords.screens}
            </TableHeading>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((project) => (
            <TableRow key={project.key}>
              <TableHeading scope="row">
                <ProjectInCell project={project} />
              </TableHeading>
              <TableCell>
                <PersonInCell person={project.lead} />
              </TableCell>
              <TableCell>{project.due}</TableCell>
              <TableCell isNumber>{project.screens}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Section>
  );
};
