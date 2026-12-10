"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Hint,
  HintContent,
  HintProvider,
  HintTrigger,
} from "@pcx-agency/design-system/components/hint";
import {
  IconCheck,
  IconChevron,
  IconClose,
  IconMore,
} from "@pcx-agency/design-system/components/icons";
import { useState } from "react";
import type { ReactNode } from "react";

import { hintActions } from "./hint-data";
import type { HintAction } from "./hint-data";
import { editorName, nextEditorName, ownerName } from "./project-people";
import { projectStates, projectStory, studioPages } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Facts, ScreenHead } from "./screen";
import { Section } from "./section";

const icons: Record<HintAction["key"], ReactNode> = {
  done: <IconCheck />,
  next: <IconChevron />,
  more: <IconMore />,
  close: <IconClose />,
};

// The pages of the project the bar steps through, with what is known of each. Their names and
// their states are the story's.
const pages = [
  {
    ...studioPages.about,
    editor: editorName,
    words: "420",
    comments: "2",
    review: "Friday",
  },
  {
    ...studioPages.work,
    editor: ownerName,
    words: "680",
    comments: "4",
    review: "Friday",
  },
  {
    ...studioPages.contact,
    editor: nextEditorName,
    words: "140",
    comments: "None",
    review: "Next week",
  },
] as const;

// A page of the project in the sample tool, with a bar of buttons of an icon at the end of its
// head. Each button names itself with its `aria-label`, and its hint repeats the label for a
// pointer and a keyboard. Each does what it says: the check marks the page as done, the chevron
// steps to the next page, and the other two are read out.
export const HintInUse = function HintInUse() {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState<readonly string[]>([]);
  const [last, setLast] = useState<string>(readoutWords.none);
  const page = pages[index] ?? pages[0];
  const isDone = done.includes(page.name);

  const act = function act(action: HintAction) {
    setLast(action.label);
    if (action.key === "done") {
      // The button marks the page, and never takes the mark back: it does what its name says.
      setDone((current) =>
        current.includes(page.name) ? current : [...current, page.name],
      );
    }
    if (action.key === "next") {
      setIndex((current) => (current + 1) % pages.length);
    }
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="A page of a project, with its actions as icons. Each button names itself with an aria-label, so a touch screen and a screen reader never need the hint."
      head={
        <Readout label="Last action" className="mt-7">
          {last}
        </Readout>
      }>
      <ScreenHead
        title={page.name}
        text={`A page of ${projectStory.name.value}, edited last by ${page.editor}.`}
        isLive>
        <HintProvider>
          {/* The room inside the last button is taken back outside it, so its icon ends on
              the edge of the list. On a phone the bar takes a line of its own under the name, and
              the room inside the first button is taken back at the start instead. */}
          <div className="-mr-3 flex items-center gap-1 max-phone:mr-0 max-phone:-ml-3 max-phone:w-screen max-phone:max-w-full">
            {hintActions.map((action) => (
              <Hint key={action.key}>
                <HintTrigger
                  render={
                    <Button
                      variant="ghost"
                      color="ink"
                      size="icon"
                      aria-label={action.label}
                      onClick={() => act(action)}
                    />
                  }>
                  {icons[action.key]}
                </HintTrigger>
                <HintContent>{action.label}</HintContent>
              </Hint>
            ))}
          </div>
        </HintProvider>
      </ScreenHead>
      <div aria-live="polite">
        <Facts
          hasLineAbove
          items={[
            { term: "State", value: isDone ? projectStates.done : page.state },
            { term: "Words", value: page.words },
            { term: "Comments", value: page.comments },
            { term: "Review", value: page.review },
          ]}
        />
      </div>
    </Section>
  );
};
