import { Badge } from "@pcx.agency/design-system/components/badge";
import { AreaForScroll } from "@pcx.agency/design-system/components/scroll-area";
import {
  TableBody,
  TableCell,
  TableHeader,
  TableHeading,
  TableRow,
} from "@pcx.agency/design-system/components/table";
import type { ReactNode } from "react";

import { Cover, coverColorAt } from "./cover";
import { Row } from "./row";
import { ChangesForScroll } from "./scroll-area-changes";
import {
  changesForScroll,
  columnsForScroll,
  directionsForScroll,
  projectsForScroll,
} from "./scroll-area-data";
import type { DirectionForScroll } from "./scroll-area-data";
import { Section } from "./section";

// The projects of the team on one line that is wider than its window: a picture in a brand
// color for each, with its type, its name in thick type and the day it is due on it. The edge of
// the window cuts the next picture in the room before its words, at either width, so a field of
// color says there is more and no word is cut.
const Strip = function Strip() {
  return (
    <ul className="flex w-max gap-6">
      {projectsForScroll.map((project, index) => (
        <li key={project.name} className="h-40 w-60 rounded-control">
          <Cover
            color={coverColorAt(index)}
            hasLine={false}
            className="flex flex-col justify-between p-6">
            <span className="text-small">{project.type}</span>
            <span className="grid">
              <span className="text-heading">{project.name}</span>
              <span className="text-small">Due {project.due}</span>
            </span>
          </Cover>
        </li>
      ))}
    </ul>
  );
};

// The changes to the project as a real table, with a column for each fact. It is wider than
// its window and taller too, so it scrolls both ways. It is built of the Table's pieces in the
// window of the area, without the Table's own region, so it has one stop for the keyboard.
const ChangesTable = function ChangesTable() {
  return (
    <table className="-ms-3 w-max border-collapse text-small text-ink">
      <TableHeader>
        <TableRow>
          {columnsForScroll.map((column) => (
            <TableHeading key={column.name} className={column.width}>
              {column.name}
            </TableHeading>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {changesForScroll.map((change) => (
          <TableRow key={change.name}>
            <TableHeading scope="row">{change.name}</TableHeading>
            <TableCell>{change.kind}</TableCell>
            <TableCell>{change.editor}</TableCell>
            <TableCell>{change.when}</TableCell>
            <TableCell>
              <Badge
                point
                color={change.review === "Waiting" ? "electric-blue" : "ink"}>
                {change.review}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </table>
  );
};

// Each window is as tall as a few whole rows and the start of the next. The height of the list
// puts its bottom edge under the name of a change, before the line under it, so the next change
// shows its name and the edge cuts no word. The height of the table puts the edge in the room
// above the words of a row, and its columns put the end edge in the room after a column.
const specimens: Record<DirectionForScroll["key"], ReactNode> = {
  vertical: (
    <AreaForScroll label="Changes to the project" className="h-92 w-full">
      <ChangesForScroll changes={changesForScroll} />
    </AreaForScroll>
  ),
  horizontal: (
    <AreaForScroll
      label="Projects of the team"
      orientation="horizontal"
      className="w-full">
      <Strip />
    </AreaForScroll>
  ),
  both: (
    <AreaForScroll
      label="Changes to the project, as a table"
      orientation="both"
      className="h-92 w-full">
      <ChangesTable />
    </AreaForScroll>
  ),
};

// The three directions, each alive in a row of the same structure: the area across the row, and
// its name, its words and its code under it.
export const DirectionsForScroll = function DirectionsForScroll() {
  return (
    <Section
      id="directions"
      title="Directions"
      text="An area scrolls up and down, sideways or both ways. The bars it draws follow the direction, and the corner joins them where they meet.">
      <ul className="dash-between">
        {directionsForScroll.map((direction) => (
          <Row
            key={direction.key}
            width="full"
            name={direction.name}
            description={direction.description}
            code={direction.code}>
            {specimens[direction.key]}
          </Row>
        ))}
      </ul>
    </Section>
  );
};
