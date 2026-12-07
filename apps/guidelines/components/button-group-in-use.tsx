"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@pcx-agency/design-system/components/button-group";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@pcx-agency/design-system/components/menu";
import { ChevronDown, Redo2, Undo2 } from "lucide-react";
import { useState } from "react";

import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { Section } from "./section";

const { brief, send } = projectStory;

// The toolbar of the project brief: undo and redo joined, a share button, and a filled save button
// split from its menu. The groups stand apart, and the last action is read out.
export const ButtonGroupInUse = function ButtonGroupInUse() {
  const [last, setLast] = useState("Nothing yet");
  const run = function run(action: string) {
    return () => setLast(action);
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="The toolbar of the project brief. Three groups stand apart, and each joins its own buttons.">
      <ButtonGroup aria-label={brief.label} className="flex-wrap">
        <ButtonGroup aria-label="History">
          <Button
            variant="outline"
            size="icon"
            aria-label="Undo"
            onClick={run("Undo")}>
            <Undo2 aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Redo"
            onClick={run("Redo")}>
            <Redo2 aria-hidden="true" />
          </Button>
        </ButtonGroup>
        <ButtonGroup aria-label="Share">
          <Button variant="outline" onClick={run("Share")}>
            Share
          </Button>
        </ButtonGroup>
        <ButtonGroup aria-label="Save">
          <Button onClick={run(send)}>{send}</Button>
          <ButtonGroupSeparator />
          <Menu>
            <MenuTrigger
              render={<Button size="icon" aria-label="More ways to save" />}>
              <ChevronDown aria-hidden="true" />
            </MenuTrigger>
            <MenuContent align="end">
              <MenuItem onClick={run("Save as a draft")}>
                Save as a draft
              </MenuItem>
              <MenuItem onClick={run("Save a copy")}>Save a copy</MenuItem>
            </MenuContent>
          </Menu>
        </ButtonGroup>
      </ButtonGroup>
      <Readout label="Last action" className="mt-8">
        {last}
      </Readout>
    </Section>
  );
};
