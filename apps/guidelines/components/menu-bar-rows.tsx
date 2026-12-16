import {
  MenuItem,
  MenuSeparator,
} from "@pcx.agency/design-system/components/menu";
import { Fragment } from "react";

import type { BarRow } from "./menu-bar-data";
import {
  editLast,
  editRows,
  fileLast,
  fileRows,
  helpRows,
} from "./menu-bar-data";
import type { BarMenu } from "./menu-bar-shown";
import { MenuKeys } from "./menu-keys";

type PropsForBarItem = {
  row: BarRow;
  // What the tool does when the row is chosen.
  onChoose?: (name: string) => void;
};

// One row of a menu of the bar: its words, and its keys at the end where it has some. The keys
// are only shown. The row names them for a screen reader, and the tool binds them.
export const BarItem = function BarItem({ row, onChoose }: PropsForBarItem) {
  return (
    <MenuItem
      aria-keyshortcuts={row.keysNamed}
      onClick={() => onChoose?.(row.name)}>
      {row.name}
      {row.keys === undefined ? null : (
        <MenuKeys keys={row.keys} className="max-compact:hidden" />
      )}
    </MenuItem>
  );
};

type PropsForBarMenus = {
  onChoose?: (name: string) => void;
};

type PropsForFileMenu = PropsForBarMenus & {
  // The line and the row that archives the project. The figure leaves them out, so it stands
  // on its guides with room around it.
  hasArchive?: boolean;
};

// The File menu: three rows, a line, and the row that archives the project apart from them.
export const fileMenu = function fileMenu({
  onChoose,
  hasArchive = true,
}: PropsForFileMenu = {}): BarMenu {
  return {
    name: "File",
    rows: () => (
      <Fragment>
        {fileRows.map((row) => (
          <BarItem key={row.name} row={row} onChoose={onChoose} />
        ))}
        {hasArchive ? (
          <Fragment>
            <MenuSeparator />
            <BarItem row={fileLast} onChoose={onChoose} />
          </Fragment>
        ) : null}
      </Fragment>
    ),
  };
};

// The Edit menu: the two changes, a line, and the search.
export const editMenu = function editMenu({
  onChoose,
}: PropsForBarMenus = {}): BarMenu {
  return {
    name: "Edit",
    rows: () => (
      <Fragment>
        {editRows.map((row) => (
          <BarItem key={row.name} row={row} onChoose={onChoose} />
        ))}
        <MenuSeparator />
        <BarItem row={editLast} onChoose={onChoose} />
      </Fragment>
    ),
  };
};

// The Help menu: where to go for answers.
export const helpMenu = function helpMenu({
  onChoose,
}: PropsForBarMenus = {}): BarMenu {
  return {
    name: "Help",
    rows: () => (
      <Fragment>
        {helpRows.map((row) => (
          <BarItem key={row.name} row={row} onChoose={onChoose} />
        ))}
      </Fragment>
    ),
  };
};
