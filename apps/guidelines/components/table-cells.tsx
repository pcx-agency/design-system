import { Avatar } from "@pcx-agency/design-system/components/avatar";
import { Badge } from "@pcx-agency/design-system/components/badge";
import { Progress } from "@pcx-agency/design-system/components/progress";
import {
  TableCell,
  TableHeading,
} from "@pcx-agency/design-system/components/table";
import { AppWindow, Globe, ShoppingBag, Smartphone } from "lucide-react";
import { Fragment } from "react";
import type { ReactNode } from "react";

import type { AvatarPerson } from "./avatar-data";
import { PersonAvatar } from "./avatar-person";
import type {
  PageForTable,
  ProjectKind,
  ProjectForTable,
  StateForTable,
} from "./table-data";

type TwoLinesProps = {
  // The name, in the weight of the cell it stands in.
  name: ReactNode;
  // The quiet line under the name, such as a role or a type.
  line: string;
};

// A name over a quiet second line, close together: a tight line under the name and none
// between the two, so the pair reads as one thing in its row.
export const TwoLines = function TwoLines({ name, line }: TwoLinesProps) {
  return (
    <span className="grid">
      <span className="leading-5">{name}</span>
      <span className="text-small font-medium text-muted-ink">{line}</span>
    </span>
  );
};

type PropsForPersonInCell = {
  person: AvatarPerson;
  // A second line under the name, such as the role. Without it the name stands alone, beside a
  // smaller avatar.
  line?: string;
};

// A person in a cell: the avatar in the brand color of the person, as on the Avatar page, then
// the name, with the role under it where it is given. The name stands beside the avatar in
// words, so the avatar is hidden from a screen reader.
export const PersonInCell = function PersonInCell({
  person,
  line,
}: PropsForPersonInCell) {
  return (
    <span className="flex items-center gap-3">
      <PersonAvatar
        person={person}
        color={person.pictureColor}
        size={line === undefined ? "small" : "default"}
        isNamed={false}
      />
      {line === undefined ? (
        person.name
      ) : (
        <TwoLines name={person.name} line={line} />
      )}
    </span>
  );
};

type PropsForStateInCell = { state: StateForTable };

// A state as a badge with its point, in the color of the state. Its word says the state, so
// the color never stands alone.
export const StateInCell = function StateInCell({
  state,
}: PropsForStateInCell) {
  return (
    <Badge color={state.color} point>
      {state.name}
    </Badge>
  );
};

type PropsForProgressInCell = {
  // The name of the project, which names the line for a screen reader.
  project: string;
  value: number;
};

// How far a project has come: the progress line, 128 pixels long, then the percent, in a cell of
// numbers, which sets it as every number of a table. The percent keeps one width, so the lines
// of the column start and end together.
export const ProgressInCell = function ProgressInCell({
  project,
  value,
}: PropsForProgressInCell) {
  return (
    <span className="inline-flex items-center gap-4">
      <Progress
        value={value}
        aria-label={`Progress of ${project}`}
        className="w-32"
      />
      <span className="w-12">{value}%</span>
    </span>
  );
};

// The tile of each kind of project: its mark, and the brand color of its family. A website is
// Deep Tech Purple, a store Digital Pink, and an application Electric Blue.
const tiles: Record<
  ProjectKind,
  {
    mark: ReactNode;
    color: "deep-tech-purple" | "digital-pink" | "electric-blue";
  }
> = {
  "website": { mark: <Globe />, color: "deep-tech-purple" },
  "online-store": { mark: <ShoppingBag />, color: "digital-pink" },
  "web-application": { mark: <AppWindow />, color: "electric-blue" },
  "iphone-application": { mark: <Smartphone />, color: "electric-blue" },
  "android-application": { mark: <Smartphone />, color: "electric-blue" },
};

type PropsForProjectInCell = { project: ProjectForTable };

// A project in a cell: a tile with the mark of its kind, as the Item draws a tile, then the name
// over the kind. The tile is a square Avatar in the color of the kind, whose line and mark take
// the ink of that color. The kind stands under the name in words, so the tile is hidden from a
// screen reader, and the color never stands alone.
export const ProjectInCell = function ProjectInCell({
  project,
}: PropsForProjectInCell) {
  const tile = tiles[project.kind];
  return (
    <span className="flex items-center gap-3">
      <Avatar shape="square" color={tile.color}>
        <span className="text-(color:--avatar-ink) [&_svg]:size-5">
          {tile.mark}
        </span>
      </Avatar>
      <TwoLines name={project.name} line={project.type} />
    </span>
  );
};

type PropsForPageCells = { page: PageForTable };

// The cells of a page of the Studio website after its check: its name and its line as the
// heading of the row, its state, who changed it last and when. The table of states and the
// table of selection show the same rows.
export const PageCells = function PageCells({ page }: PropsForPageCells) {
  return (
    <Fragment>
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
    </Fragment>
  );
};
