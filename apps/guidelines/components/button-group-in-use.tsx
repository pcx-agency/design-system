"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@pcx.agency/design-system/components/button-group";
import { IconChevron } from "@pcx.agency/design-system/components/icons";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@pcx.agency/design-system/components/menu";
import { useState } from "react";

import { ExampleIconRedo, ExampleIconUndo } from "./example-icons";
import { ownerName } from "./project-people";
import { projectStory, storyProjects } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Facts, ScreenHead } from "./screen";
import { Section } from "./section";
import { actionIcons } from "./story-marks";

const { send } = projectStory;

// The project page the toolbar belongs to: its name, a quiet line, and a list of facts.
const facts = {
  name: projectStory.name.value,
  line: `Last edited by ${ownerName} on May 14`,
  rows: [
    { label: "Owner", value: ownerName },
    { label: "State", value: "In review" },
    { label: "Due", value: storyProjects.studio.due },
    { label: "Pages", value: "12" },
  ],
} as const;

// The toolbar of a project page: undo and redo joined, a share button, and a filled save button
// split from its menu. The groups stand apart, and the last action is read out beside the page.
export const ButtonGroupInUse = function ButtonGroupInUse() {
  const [last, setLast] = useState<string>(readoutWords.nothing);
  const run = function run(action: string) {
    return () => setLast(action);
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="The toolbar of a project page. Three groups stand apart, and each joins its own buttons."
      head={
        <Readout label="Last action" className="mt-7">
          {last}
        </Readout>
      }>
      <ScreenHead title={facts.name} text={facts.line}>
        <ButtonGroup aria-label="Project actions" className="flex-wrap">
          <ButtonGroup aria-label="History">
            <Button
              variant="outline"
              size="icon"
              aria-label="Undo"
              onClick={run("Undo")}>
              <ExampleIconUndo />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Redo"
              onClick={run("Redo")}>
              <ExampleIconRedo />
            </Button>
          </ButtonGroup>
          {/* On a phone the share button keeps only its icon, so the toolbar stays on one
              line. Each form is a group of its own, so the group rounds its corners. */}
          <ButtonGroup aria-label="Share" className="max-narrow:hidden">
            <Button variant="outline" onClick={run("Share")}>
              <actionIcons.share data-icon="inline-start" />
              Share
            </Button>
          </ButtonGroup>
          <ButtonGroup aria-label="Share" className="narrow:hidden">
            <Button
              variant="outline"
              size="icon"
              aria-label="Share"
              onClick={run("Share")}>
              <actionIcons.share />
            </Button>
          </ButtonGroup>
          <ButtonGroup aria-label="Save">
            <Button onClick={run(send)}>{send}</Button>
            <ButtonGroupSeparator />
            <Menu>
              <MenuTrigger
                render={<Button size="icon" aria-label="More ways to save" />}>
                <IconChevron className="rotate-90" />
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
      </ScreenHead>
      <Facts
        items={facts.rows.map((row) => ({ term: row.label, value: row.value }))}
        hasLineAbove
      />
    </Section>
  );
};
