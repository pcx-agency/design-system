"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { useState } from "react";

import { Readouts } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";
import {
  collapseWords,
  destinations,
  wordsForTool,
  menuWords,
} from "./side-bar-data";
import { StudioNavigation } from "./side-bar-navigation";
import { SideBarWindow } from "./side-bar-window";

// The whole tool of the studio team, as ShadCN shows its side bar first: the studio in the
// head with its menu, the inbox and the calendar, the projects with their counts and the action
// that opens the menu of each, the clients, the settings with their inner list, and the person
// at the foot with the user menu. Every row opens its page beside the side bar. The side bar
// narrows to its icons, and Control or Command with B opens and closes it. The read-outs name
// the page opened last, the last row chosen in a menu, and what the side bar does now.
export const SideBarTool = function SideBarTool() {
  const [current, setCurrent] = useState("studio");
  const [opened, setOpened] = useState<string>(readoutWords.none);
  const [chosen, setChosen] = useState<string>(readoutWords.none);
  const [open, setOpen] = useState(true);
  const page = destinations[current] ?? destinations.studio;

  return (
    <Section
      id="the-tool"
      title="The tool"
      text="The tool the studio team works in, whole. Open a project, its menu or the person at the foot, and press Control B, or Command B on a Mac, to narrow it."
      head={
        <Readouts
          className="mt-7"
          items={[
            { label: wordsForTool.page, value: opened },
            { label: wordsForTool.action, value: chosen },
            {
              label: wordsForTool.state,
              value: open ? collapseWords.open : collapseWords.narrowed,
            },
          ]}
        />
      }>
      <SideBarWindow
        name="in full"
        box="h-196 w-full max-phone:h-auto"
        collapsible="icon"
        open={open}
        onOpenChange={setOpen}
        hasShortcut
        navigation={
          <StudioNavigation
            form="full"
            current={current}
            onOpen={(key) => {
              setCurrent(key);
              setOpened(destinations[key]?.title ?? readoutWords.none);
            }}
            onAction={(key) => setChosen(menuWords[key] ?? key)}
          />
        }
        place={page?.place ?? ""}
        page={page?.title}>
        {page === undefined ? null : (
          <div>
            <ScreenHead title={page.title} text={page.line} isLive>
              <Button size="small">{page.action}</Button>
            </ScreenHead>
            <ScreenList>
              {page.rows.map((row) => (
                <ScreenRow key={row.name} align="baseline">
                  <span className="grid min-w-0">
                    <span className="text-body text-ink">{row.name}</span>
                    <span className="text-small text-muted-ink">
                      {row.detail}
                    </span>
                  </span>
                  <span className="shrink-0 text-small text-muted-ink tabular-nums">
                    {row.end}
                  </span>
                </ScreenRow>
              ))}
            </ScreenList>
          </div>
        )}
      </SideBarWindow>
    </Section>
  );
};
