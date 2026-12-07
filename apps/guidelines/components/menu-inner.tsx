"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuInner,
  MenuInnerContent,
  MenuInnerTrigger,
  MenuTrigger,
} from "@pcx-agency/design-system/components/menu";
import { Link, Mail, MessageSquare } from "lucide-react";

import { MenuSpecimen } from "./menu-specimen";
import { Section } from "./section";

// A row that opens a second panel at its side. The panel looks like the first, and the row
// keeps a wash of the ink while the panel is open.
export const MenuInnerSection = function MenuInnerSection() {
  return (
    <Section
      id="inner-menu"
      title="Inner menu"
      text="A row with a chevron opens another panel. The right arrow key opens it, and the left arrow key closes it."
      isFlush>
      <MenuSpecimen note="While the second panel is open, its row holds the ink at 10 percent, unless the pointer or the keyboard is on it.">
        <Menu>
          <MenuTrigger render={<Button variant="ghost" />}>Actions</MenuTrigger>
          <MenuContent>
            <MenuItem>Start a project</MenuItem>
            <MenuInner>
              <MenuInnerTrigger>Share</MenuInnerTrigger>
              <MenuInnerContent>
                <MenuItem>
                  <Mail aria-hidden="true" />
                  Send by email
                </MenuItem>
                <MenuItem>
                  <MessageSquare aria-hidden="true" />
                  Send a message
                </MenuItem>
                <MenuItem>
                  <Link aria-hidden="true" />
                  Copy the link
                </MenuItem>
              </MenuInnerContent>
            </MenuInner>
            <MenuItem>Save changes</MenuItem>
          </MenuContent>
        </Menu>
      </MenuSpecimen>
    </Section>
  );
};
