"use client";

// The inner menu of the ways to share, as one piece for the three pages that show it.

import {
  MenuInner,
  MenuInnerContent,
  MenuInnerTrigger,
  MenuItem,
} from "@pcx-agency/design-system/components/menu";
import { Fragment } from "react";
import type { ReactNode } from "react";

import { stayInPlace } from "./layer-held";
import { shareActions, shareTrigger } from "./share-inner-menu-data";

// The panels of an inner menu are narrow, so the two fit side by side in the column, and on a
// phone they are 144 pixels wide.
export const narrowPanels = "w-48 max-phone:w-36 max-phone:min-w-0";

type PropsForShareRows = {
  // The row before the inner menu, and the row after it.
  first: ReactNode;
  last: ReactNode;
  // True for the picture of the open row, which holds the panel open in its box.
  isOpen: boolean;
  // The box of the picture, where the panel held open stands.
  container?: HTMLElement;
};

// A row, the row with the chevron that opens the ways to share, and a row after it. Only the
// picture of the open row holds its panel open, in its box.
export const ShareRows = function ShareRows({
  first,
  last,
  isOpen,
  container,
}: PropsForShareRows) {
  return (
    <Fragment>
      <MenuItem>{first}</MenuItem>
      <MenuInner open={isOpen && container ? true : undefined}>
        <MenuInnerTrigger>{shareTrigger}</MenuInnerTrigger>
        <MenuInnerContent
          container={isOpen ? container : undefined}
          collisionAvoidance={isOpen && container ? stayInPlace : undefined}
          className={`max-h-none ${narrowPanels}`}>
          {shareActions.map((action) => (
            <MenuItem key={action}>{action}</MenuItem>
          ))}
        </MenuInnerContent>
      </MenuInner>
      <MenuItem>{last}</MenuItem>
    </Fragment>
  );
};
