"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { useState } from "react";

import { Readouts } from "./readout";
import { Row } from "./row";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";
import type { CollapseKind } from "./side-bar-data";
import {
  collapseKinds,
  collapseWords,
  groupNames,
  projectName,
  projectPageHead,
  projectPages,
} from "./side-bar-data";
import { StudioNavigation } from "./side-bar-navigation";
import { SideBarWindow } from "./side-bar-window";

// The size of each window: as tall as its page, the taller of the two, so nothing in the window
// scrolls. On a phone the words of the page wrap onto more lines, so there the window is as
// tall as its page, and the window that stays open shows its side bar alone.
const boxes = {
  offcanvas: "h-119 w-full max-phone:h-auto",
  icon: "h-119 w-full max-phone:h-auto",
  none: "h-119 w-full max-phone:w-fit",
} as const;

// The pages of the project of the story, beside the side bar of each window.
const ProjectPages = function ProjectPages() {
  return (
    <div>
      <ScreenHead title={projectPageHead.title} text={projectPageHead.line}>
        <Button size="small">{projectPageHead.action}</Button>
      </ScreenHead>
      <ScreenList>
        {projectPages.map((page) => (
          <ScreenRow key={page.name}>
            <span className="grid min-w-0">
              <span className="text-body text-ink">{page.name}</span>
              <span className="text-small text-muted-ink">{page.detail}</span>
            </span>
          </ScreenRow>
        ))}
      </ScreenList>
    </div>
  );
};

// What a side bar of a kind says when it is closed.
const wordsWhenClosed: Record<CollapseKind["key"], string> = {
  offcanvas: collapseWords.away,
  icon: collapseWords.narrowed,
  none: collapseWords.always,
};

// What a side bar of a kind says when it is open. The one that can't close is always open.
const wordsWhenOpen: Record<CollapseKind["key"], string> = {
  offcanvas: collapseWords.open,
  icon: collapseWords.open,
  none: collapseWords.always,
};

// The three kinds of side bar, each in a window of the studio's tool with the project of the
// story open beside it. The trigger in the bar of a window opens and closes its side bar, and
// the read-out says what each one does now. Below the tablet width the trigger opens the sheet,
// and the side bar that can't close keeps its column, so its page leaves the narrow window.
export const SideBarCollapse = function SideBarCollapse() {
  const [open, setOpen] = useState<Record<CollapseKind["key"], boolean>>({
    offcanvas: true,
    icon: true,
    none: true,
  });

  return (
    <Section
      id="collapse"
      title="Collapse"
      text="What a side bar does when it closes, set once with collapsible. Press the button in the bar of a window to open or close its side bar."
      head={
        <Readouts
          className="mt-7"
          items={collapseKinds.map((kind) => ({
            label: kind.name,
            value: open[kind.key]
              ? wordsWhenOpen[kind.key]
              : wordsWhenClosed[kind.key],
          }))}
        />
      }>
      <ul className="dash-between">
        {collapseKinds.map((kind) => (
          <Row
            key={kind.key}
            width="full"
            name={kind.name}
            description={kind.description}
            code={kind.code}>
            <SideBarWindow
              name={kind.name.toLowerCase()}
              box={boxes[kind.key]}
              collapsible={kind.key}
              open={open[kind.key]}
              onOpenChange={(next) =>
                setOpen((value) => ({ ...value, [kind.key]: next }))
              }
              navigation={<StudioNavigation form="short" current="studio" />}
              place={groupNames.projects}
              page={projectName}
              inset={kind.key === "none" ? "max-phone:hidden" : ""}>
              <ProjectPages />
            </SideBarWindow>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
