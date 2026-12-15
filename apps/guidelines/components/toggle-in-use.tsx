"use client";

import { Toggle } from "@pcx.agency/design-system/components/toggle";
import { useState } from "react";

import { ExampleIconStar } from "./example-icons";
import { inWords } from "./opening-facts";
import { editorName, nextEditorName, ownerName } from "./project-people";
import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";

// The pages of the Studio website, each with who changed it last and when.
const pages = [
  { name: "Home", line: `Edited by ${ownerName} on May 14` },
  { name: "Work", line: `Edited by ${editorName} on May 12` },
  { name: "About the studio", line: `Edited by ${nextEditorName} on May 8` },
  { name: "Contact", line: `Edited by ${editorName} on May 6` },
] as const;

// The pages of a project, each with a toggle at the end of its row that stars it. The toggle
// has only an icon, so each one is named for its page. How many are starred is read out beside
// the list, so the read-out says what the toggles did.
export const ToggleInUse = function ToggleInUse() {
  const [starred, setStarred] = useState<readonly string[]>(["Home"]);
  const count =
    starred.length === 0
      ? "None"
      : `${inWords(starred.length)} of ${inWords(pages.length).toLowerCase()}`;
  const star = function star(name: string) {
    return function change(isPressed: boolean) {
      setStarred(
        isPressed
          ? [...starred, name]
          : starred.filter((entry) => entry !== name),
      );
    };
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="An icon-only toggle at the end of each row of a list. Each one is named for its row."
      head={
        <Readout label="Pages starred" className="mt-7">
          {count}
        </Readout>
      }>
      <ScreenHead
        title="Pages"
        text={`The pages of the ${projectStory.name.value}. Star the ones you open most, so they stay at hand.`}
      />
      <ScreenList>
        {pages.map((page) => (
          <ScreenRow key={page.name} gap={4}>
            <div className="min-w-0">
              <p className="text-body text-ink">{page.name}</p>
              <p className="mt-1 text-small text-muted-ink">{page.line}</p>
            </div>
            <Toggle
              size="icon"
              color="innovation-yellow"
              pressed={starred.includes(page.name)}
              onPressedChange={star(page.name)}
              aria-label={`Star ${page.name}`}>
              <ExampleIconStar />
            </Toggle>
          </ScreenRow>
        ))}
      </ScreenList>
    </Section>
  );
};
