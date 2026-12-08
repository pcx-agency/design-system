"use client";

import { ContextMenuContent } from "@pcx-agency/design-system/components/context-menu";
import {
  Menu,
  MenuCheck,
  MenuGroup,
  MenuInner,
  MenuInnerContent,
  MenuInnerTrigger,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "@pcx-agency/design-system/components/menu";
import { Fragment } from "react";

import {
  actionLast,
  actionRows,
  densities,
  shareActions,
  viewChecks,
} from "./context-menu-data";
import type { ContextMenuKind } from "./context-menu-data";
import { LayerHeld, stayInPlace } from "./layer-held";

// The size of each picture, which is the size of its panels. A row is 40 pixels, a label 32, a
// line 9 with its room, and a panel adds its padding and its line, 10 pixels. The inner panel
// stands 4 pixels beyond the edge of its parent. On a phone the panels of the inner menu are
// 144 pixels wide, so the two fit side by side. A change to the Menu's measures changes these.
const boxes: Record<ContextMenuKind["key"], string> = {
  actions: "h-[179px] w-56",
  choices: "h-[283px] w-56",
  inner: "h-[130px] w-[388px] max-phone:w-[292px]",
};

const narrow = "w-48 max-phone:w-36 max-phone:min-w-0";

// The rows of each picture.
const Rows = function Rows({
  kind,
  container,
}: {
  kind: ContextMenuKind["key"];
  container: HTMLElement;
}) {
  if (kind === "choices") {
    return (
      <Fragment>
        <MenuGroup>
          <MenuLabel>Show</MenuLabel>
          {viewChecks.map((name) => (
            <MenuCheck key={name} checked={name === viewChecks[0]}>
              {name}
            </MenuCheck>
          ))}
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuLabel>Density</MenuLabel>
          <MenuRadioGroup value={densities[1]}>
            {densities.map((density) => (
              <MenuRadioItem key={density} value={density}>
                {density}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuGroup>
      </Fragment>
    );
  }
  if (kind === "inner") {
    return (
      <Fragment>
        <MenuItem>{actionRows[0]?.name}</MenuItem>
        <MenuInner open>
          <MenuInnerTrigger>Share</MenuInnerTrigger>
          <MenuInnerContent
            container={container}
            collisionAvoidance={stayInPlace}
            className={`max-h-none ${narrow}`}>
            {shareActions.map((action) => (
              <MenuItem key={action}>{action}</MenuItem>
            ))}
          </MenuInnerContent>
        </MenuInner>
        <MenuItem>{actionRows[1]?.name}</MenuItem>
      </Fragment>
    );
  }
  return (
    <Fragment>
      {actionRows.map((row) => (
        <MenuItem key={row.name}>
          {row.name}
          {row.keys === undefined ? null : (
            <MenuShortcut>{row.keys}</MenuShortcut>
          )}
        </MenuItem>
      ))}
      <MenuSeparator />
      <MenuItem disabled>{actionLast.name}</MenuItem>
    </Fragment>
  );
};

type PropsForContextMenuHeld = {
  kind: ContextMenuKind["key"];
};

// A context menu held open, for a picture: the panel alone, as large as it is, with no area
// around it. A context menu is always modal in Base UI, so a Menu is held open instead: its
// rows and its panel are the very ones a context menu draws. An unseen element at the top left
// of the box is its anchor, and the panel stands on it, as it stands on the point a person
// pressed. It keeps its place and its full height whatever room the window has.
export const ContextMenuHeld = function ContextMenuHeld({
  kind,
}: PropsForContextMenuHeld) {
  return (
    <LayerHeld className={`contain-paint ${boxes[kind]}`}>
      {(container) => (
        <Menu open modal={false}>
          <MenuTrigger
            nativeButton={false}
            render={<span className="absolute top-0 left-0 size-0" />}
          />
          <ContextMenuContent
            container={container}
            collisionAvoidance={stayInPlace}
            className={`max-h-none ${kind === "inner" ? narrow : "w-56"}`}>
            <Rows kind={kind} container={container} />
          </ContextMenuContent>
        </Menu>
      )}
    </LayerHeld>
  );
};
