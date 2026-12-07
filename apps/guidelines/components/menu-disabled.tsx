"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@pcx-agency/design-system/components/menu";
import { Clipboard, Copy, Scissors } from "lucide-react";

import { MenuSpecimen } from "./menu-specimen";
import { Section } from "./section";

// A row that can't be used is half as strong and takes no pointer. The keyboard skips it.
export const MenuDisabled = function MenuDisabled() {
  return (
    <Section
      id="disabled"
      title="Disabled"
      text="A row that can't be used right now stays in the list, half as strong."
      isFlush>
      <MenuSpecimen note="It takes no pointer, so the field never moves onto it.">
        <Menu>
          <MenuTrigger render={<Button variant="outline" />}>Edit</MenuTrigger>
          <MenuContent>
            <MenuItem>
              <Scissors aria-hidden="true" />
              Cut
            </MenuItem>
            <MenuItem>
              <Copy aria-hidden="true" />
              Copy
            </MenuItem>
            <MenuItem disabled>
              <Clipboard aria-hidden="true" />
              Paste
            </MenuItem>
          </MenuContent>
        </Menu>
      </MenuSpecimen>
    </Section>
  );
};
