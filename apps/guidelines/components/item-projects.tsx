import { IconChevron } from "@pcx.agency/design-system/components/icons";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemLink,
  ItemMedia,
  ItemTitle,
  ItemValue,
} from "@pcx.agency/design-system/components/item";
import type { MouseEvent } from "react";

import { projectRows } from "./item-data";
import { projectMarks } from "./story-marks";

type PropsForItemProjects = {
  // Where each link leads on this page.
  href: string;
  // The classes that hold one row in a state, and the place of that row.
  classesForHeld?: string;
  held?: number;
  // What a press on a row does, where the example reads it out.
  onOpen?: (event: MouseEvent<HTMLAnchorElement>, name: string) => void;
  // The due day stands at the end, before the chevron. A narrow example, such as the figure of
  // the opening, leaves it out and keeps the chevron alone.
  hasDueAtEnd?: boolean;
  className?: string;
};

// The three projects due first, each a link: a tile in its brand color with the mark of its
// type, the name over the person who leads it, and the due day with a chevron at the end. The
// opening and the Linked section show it, so the linked row looks the same in both.
export const ItemProjects = function ItemProjects({
  href,
  classesForHeld = "",
  held,
  onOpen,
  hasDueAtEnd = true,
  className = "",
}: PropsForItemProjects) {
  return (
    <ItemGroup className={className}>
      {projectRows.map((project, index) => {
        const Mark = projectMarks[project.type];
        return (
          <Item key={project.name}>
            <ItemMedia variant="tile" color={project.color}>
              <Mark />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>
                <ItemLink
                  href={href}
                  className={index === held ? classesForHeld : ""}
                  onClick={
                    onOpen === undefined
                      ? undefined
                      : (event) => onOpen(event, project.name)
                  }>
                  {project.name}
                </ItemLink>
              </ItemTitle>
              <ItemDescription>{project.line}</ItemDescription>
            </ItemContent>
            <ItemValue>
              {hasDueAtEnd ? project.due : null}
              <IconChevron />
            </ItemValue>
          </Item>
        );
      })}
    </ItemGroup>
  );
};
