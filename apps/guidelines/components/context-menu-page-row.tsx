import { ContextMenuTrigger } from "@pcx.agency/design-system/components/context-menu";
import type { ContextMenuTriggerProps } from "@pcx.agency/design-system/components/context-menu";

import type { ProjectPage } from "./context-menu-data";

// The look of a row of the list of pages. The part draws nothing for its area, so the page
// gives the row its room, its corner and its open look: a wash of the ink while its menu is
// open, the wash an inner menu gives its own row. The room inside the row is taken back outside
// it, so the name lines up with the heading above the list.
export const pageRowClasses =
  "-mx-4 flex items-center justify-between gap-6 rounded-control px-4 py-4 data-popup-open:bg-ink/quiet";

// The wash of the open look, held on for a picture of the state.
export const pageRowOpen = "bg-ink/quiet";

type PropsForPageRow = {
  page: ProjectPage;
  className?: string;
} & Pick<ContextMenuTriggerProps, "tabIndex" | "onKeyDown">;

// One page of the project, as the area a press opens a menu on: its name, and who changed it
// last at the end.
export const PageRow = function PageRow({
  page,
  className = "",
  tabIndex,
  onKeyDown,
}: PropsForPageRow) {
  return (
    <ContextMenuTrigger
      tabIndex={tabIndex}
      onKeyDown={onKeyDown}
      className={`${pageRowClasses} ${className}`}>
      <span className="text-body text-ink">{page.name}</span>
      <span className="text-small text-muted-ink">{page.edited}</span>
    </ContextMenuTrigger>
  );
};
