"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { Check } from "@pcx.agency/design-system/components/check";
import { IconMore } from "@pcx.agency/design-system/components/icons";
import { Input } from "@pcx.agency/design-system/components/input";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@pcx.agency/design-system/components/menu";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@pcx.agency/design-system/components/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@pcx.agency/design-system/components/select";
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
import type { MouseEvent } from "react";

import { inWords } from "./opening-facts";
import { Readouts } from "./readout";
import { readoutWords } from "./readout-words";
import { sampleAddress, stayOnPage } from "./sample-link";
import { ScreenHead } from "./screen";
import { Section } from "./section";
import { PersonInCell, ProjectInCell, StateInCell } from "./table-cells";
import {
  captions,
  columnWords,
  inUseWords,
  projectsForTable,
  sortingWords,
  statesForTable,
} from "./table-data";
import type { ProjectForTable } from "./table-data";
import { isPressOnRow, keysWith } from "./table-press";

type Column = "name" | "due";
type Order = "ascending" | "descending";
type Sorted = { column: Column; order: Order } | undefined;

// Four rows to a page.
const size = 4;

const everyKey = projectsForTable.map((project) => project.key);

// The choices of the filter: every state, then each state a project can be in.
const filters = [
  { value: "all", label: inUseWords.everyState },
  ...[statesForTable.progress, statesForTable.review, statesForTable.done].map(
    (state) => ({ value: state.name, label: state.name }),
  ),
];

const compare: Record<
  Column,
  (first: ProjectForTable, second: ProjectForTable) => number
> = {
  name: (first, second) => first.name.localeCompare(second.name),
  due: (first, second) => first.dueOrder - second.dueOrder,
};

// The count of projects, in words.
const projectsInWords = function projectsInWords(count: number): string {
  return `${inWords(count)} ${count === 1 ? "project" : "projects"}`;
};

type PropsForActions = {
  project: ProjectForTable;
  onChoose: (action: string) => void;
};

// The menu at the end of a row, named for its project. Its rows are the Menu's, as they stand.
const ActionsForRow = function ActionsForRow({
  project,
  onChoose,
}: PropsForActions) {
  const [open, copy, archive] = inUseWords.actions;
  return (
    <Menu>
      <MenuTrigger
        render={
          <Button
            variant="ghost"
            color="ink"
            size="icon-small"
            className="-me-2"
            aria-label={`Actions for ${project.name}`}
          />
        }>
        <IconMore />
      </MenuTrigger>
      <MenuContent align="end">
        {[open, copy].map((action) => (
          <MenuItem
            key={action}
            onClick={() => onChoose(`${action}: ${project.name}`)}>
            {action}
          </MenuItem>
        ))}
        <MenuSeparator />
        <MenuItem onClick={() => onChoose(`${archive}: ${project.name}`)}>
          {archive}
        </MenuItem>
      </MenuContent>
    </Menu>
  );
};

// The projects of the team in the tool, as one screen: a head with the main action, a search by
// name and a filter by state, the table with a check box, two columns that sort and a menu on
// each row, and a foot with the count of the selected rows and the pages. The page holds the
// search, the filter, the order, the selection and the page, and tells the table each of them.
// A selection stays across the pages, and the box in the head selects the rows of this page.
// What a person does is read out beside the screen.
export const TableInUse = function TableInUse() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [sorted, setSorted] = useState<Sorted>({
    column: "due",
    order: "ascending",
  });
  const [keys, setKeys] = useState<readonly string[]>([]);
  const [page, setPage] = useState(1);
  const [last, setLast] = useState<string>(readoutWords.none);

  const found = projectsForTable.filter(
    (project) =>
      project.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (filter === "all" || project.state.name === filter),
  );
  if (sorted !== undefined) {
    const sign = sorted.order === "ascending" ? 1 : -1;
    found.sort((first, second) => sign * compare[sorted.column](first, second));
  }
  const total = Math.max(1, Math.ceil(found.length / size));
  const current = Math.min(page, total);
  const shown = found.slice((current - 1) * size, current * size);
  const shownKeys = shown.map((project) => project.key);
  const shownSelected = shownKeys.filter((key) => keys.includes(key));
  const isEvery = shown.length > 0 && shownSelected.length === shown.length;

  const sort = function sort(column: Column) {
    if (sorted?.column !== column) {
      setSorted({ column, order: "ascending" });
    } else if (sorted.order === "ascending") {
      setSorted({ column, order: "descending" });
    } else {
      setSorted(undefined);
    }
  };
  const orderOf = function orderOf(column: Column) {
    return sorted?.column === column ? sorted.order : "none";
  };
  const change = function change(key: string, isOn: boolean) {
    setKeys(keysWith(everyKey, keys, key, isOn));
  };
  const changePage = function changePage(isOn: boolean) {
    setKeys(
      everyKey.filter((key) =>
        shownKeys.includes(key) ? isOn : keys.includes(key),
      ),
    );
  };
  const go = (target: number) => (event: MouseEvent<HTMLElement>) => {
    stayOnPage(event);
    setPage(target);
  };
  const addressOf = (target: number) =>
    sampleAddress(`/projects?page=${target}`);

  const orderWords =
    sorted === undefined
      ? sortingWords.none
      : sortingWords.orders[sorted.column][sorted.order];
  const selectionInWords =
    keys.length === 0 ? "None" : projectsInWords(keys.length);

  return (
    <Section
      id="in-use"
      title="In use"
      text="The projects of a team: a search and a filter over the table, a menu on each row, and the count and the pages under it."
      head={
        <Readouts
          className="mt-7"
          layout="stacked"
          items={[
            { label: inUseWords.selected, value: selectionInWords },
            { label: inUseWords.order, value: orderWords },
            { label: inUseWords.last, value: last },
          ]}
        />
      }>
      <ScreenHead title={inUseWords.title} text={inUseWords.line}>
        <Button size="small" onClick={() => setLast(inUseWords.action)}>
          {inUseWords.action}
        </Button>
      </ScreenHead>
      <div className="flex gap-3 pb-6 max-narrow:grid">
        <div className="min-w-0 flex-1">
          <Input
            type="search"
            aria-label={inUseWords.search}
            placeholder={inUseWords.placeholder}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
          />
        </div>
        <div className="w-56 shrink-0 max-narrow:w-full">
          <Select
            items={filters}
            value={filter}
            onValueChange={(value) => {
              setFilter(value ?? "all");
              setPage(1);
            }}>
            <SelectTrigger aria-label={inUseWords.filter}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {filters.map((choice) => (
                <SelectItem key={choice.value} value={choice.value}>
                  {choice.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <Table>
        <TableCaption className="sr-only">{captions.inUse}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHeading className="w-px">
              <Check
                aria-label={inUseWords.all}
                checked={isEvery}
                disabled={shown.length === 0}
                indeterminate={shownSelected.length > 0 && !isEvery}
                onCheckedChange={changePage}
              />
            </TableHeading>
            <TableHeading
              className="w-full"
              sort={orderOf("name")}
              onSort={() => sort("name")}>
              {columnWords.project}
            </TableHeading>
            <TableHeading>{columnWords.lead}</TableHeading>
            <TableHeading>{columnWords.state}</TableHeading>
            <TableHeading sort={orderOf("due")} onSort={() => sort("due")}>
              {columnWords.due}
            </TableHeading>
            <TableHeading className="w-px">
              <span className="sr-only">{columnWords.actions}</span>
            </TableHeading>
          </TableRow>
        </TableHeader>
        <TableBody>
          {shown.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="h-24 text-center whitespace-normal text-muted-ink">
                {inUseWords.empty}
              </TableCell>
            </TableRow>
          ) : (
            shown.map((project) => {
              const isSelected = keys.includes(project.key);
              return (
                <TableRow
                  key={project.key}
                  isSelected={isSelected}
                  onClick={(event) => {
                    if (isPressOnRow(event)) {
                      change(project.key, !isSelected);
                    }
                  }}>
                  <TableCell className="w-px">
                    <Check
                      aria-label={`Select ${project.name}`}
                      checked={isSelected}
                      onCheckedChange={(isOn) => change(project.key, isOn)}
                    />
                  </TableCell>
                  <TableHeading scope="row">
                    <ProjectInCell project={project} />
                  </TableHeading>
                  <TableCell>
                    <PersonInCell person={project.lead} />
                  </TableCell>
                  <TableCell>
                    <StateInCell state={project.state} />
                  </TableCell>
                  <TableCell>{project.due}</TableCell>
                  <TableCell className="w-px">
                    <ActionsForRow project={project} onChoose={setLast} />
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 dash-top pt-6">
        <p className="text-small text-muted-ink" aria-live="polite">
          {keys.length === 0
            ? `${projectsInWords(found.length)} found, none selected`
            : `${inWords(keys.length)} of ${inWords(projectsForTable.length).toLowerCase()} selected`}
        </p>
        <Pagination label={inUseWords.pages} className="w-auto">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href={current > 1 ? addressOf(current - 1) : undefined}
                onClick={current > 1 ? go(current - 1) : undefined}
              />
            </PaginationItem>
            {Array.from({ length: total }, (_, index) => index + 1).map(
              (place) => (
                <PaginationItem key={place}>
                  <PaginationLink
                    href={addressOf(place)}
                    isActive={place === current}
                    onClick={go(place)}>
                    {place}
                  </PaginationLink>
                </PaginationItem>
              ),
            )}
            <PaginationItem>
              <PaginationNext
                href={current < total ? addressOf(current + 1) : undefined}
                onClick={current < total ? go(current + 1) : undefined}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </Section>
  );
};
