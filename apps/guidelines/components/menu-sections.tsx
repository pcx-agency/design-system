"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "@pcx-agency/design-system/components/menu";
import { Copy, LogOut, Pencil, Settings, Share2 } from "lucide-react";

import { MenuSpecimen } from "./menu-specimen";
import { Section } from "./section";

// Rows in groups, each group under a label and divided by a line. Icons stand before the text
// and shortcuts at the end. The icons only decorate, so assistive technology skips them.
export const MenuSections = function MenuSections() {
  return (
    <Section
      id="sections"
      title="Sections"
      text="Groups with a label, icons before the text and shortcuts at the end of a row."
      isFlush>
      <MenuSpecimen note="A label names its group, and a line divides one group from the next. An icon takes the muted ink, and the shortcut stands in the code type.">
        <Menu>
          <MenuTrigger render={<Button variant="outline" />}>
            Project
          </MenuTrigger>
          <MenuContent>
            <MenuGroup>
              <MenuLabel>Project</MenuLabel>
              <MenuItem aria-keyshortcuts="Meta+R">
                <Pencil aria-hidden="true" />
                Rename
                <MenuShortcut>⌘R</MenuShortcut>
              </MenuItem>
              <MenuItem aria-keyshortcuts="Meta+D">
                <Copy aria-hidden="true" />
                Duplicate
                <MenuShortcut>⌘D</MenuShortcut>
              </MenuItem>
              <MenuItem>
                <Share2 aria-hidden="true" />
                Share
              </MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuLabel>Account</MenuLabel>
              <MenuItem aria-keyshortcuts="Meta+,">
                <Settings aria-hidden="true" />
                Settings
                <MenuShortcut>⌘,</MenuShortcut>
              </MenuItem>
              <MenuItem aria-keyshortcuts="Shift+Meta+Q">
                <LogOut aria-hidden="true" />
                Sign out
                <MenuShortcut>⇧⌘Q</MenuShortcut>
              </MenuItem>
            </MenuGroup>
          </MenuContent>
        </Menu>
      </MenuSpecimen>
    </Section>
  );
};
