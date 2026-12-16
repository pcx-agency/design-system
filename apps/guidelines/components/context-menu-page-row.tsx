import { Button } from "@pcx.agency/design-system/components/button";
import { ContextMenuTrigger } from "@pcx.agency/design-system/components/context-menu";
import { IconMore } from "@pcx.agency/design-system/components/icons";
import {
  Menu,
  MenuContent,
  MenuTrigger,
} from "@pcx.agency/design-system/components/menu";
import type { ReactNode } from "react";

import type { ProjectPage } from "./context-menu-data";

// The look of a row of the list of pages. The part draws nothing for its area, so the page
// gives the row its room, its corner and its open look: a wash of the ink while its menu is
// open, the wash an inner menu gives its own row. The room inside the row is taken back outside
// it, so the name lines up with the heading above the list.
export const pageRowClasses =
  "-mx-4 flex items-center justify-between gap-6 rounded-control px-4 py-4 data-popup-open:bg-ink/quiet";

// The wash of the open look, held on for a picture of the state.
export const pageRowOpen = "bg-ink/quiet";

type PropsForRowMenu = {
  // What the row is, which names the button for a screen reader.
  name: string;
  // The rows of the menu.
  children: ReactNode;
};

// The button at the end of a row, with the same actions as the menu of a right-click, so every
// person reaches them. The room inside the button is taken back outside it, so its dots end on
// the edge of the button over the list.
export const RowMenu = function RowMenu({ name, children }: PropsForRowMenu) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <Button
            variant="ghost"
            color="ink"
            size="icon"
            className="-mr-3"
            aria-label={`Actions for ${name}`}
          />
        }>
        <IconMore />
      </MenuTrigger>
      <MenuContent align="end">{children}</MenuContent>
    </Menu>
  );
};

type PropsForPageRow = {
  page: ProjectPage;
  className?: string;
  // What stands after the words, such as the button with the actions of the row.
  end?: ReactNode;
};

// One page of the project, as the area a press opens a menu on: its name, and who changed it
// last at the end. It takes the focus, so the keyboard opens its menu too.
export const PageRow = function PageRow({
  page,
  className = "",
  end,
}: PropsForPageRow) {
  return (
    <ContextMenuTrigger
      tabIndex={0}
      className={`${pageRowClasses} ${className}`}>
      <span className="text-body text-ink">{page.name}</span>
      <span className="flex items-center gap-4 text-small text-muted-ink">
        {page.edited}
        {end}
      </span>
    </ContextMenuTrigger>
  );
};
