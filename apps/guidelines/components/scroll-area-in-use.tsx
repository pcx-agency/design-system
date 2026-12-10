"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { AreaForScroll } from "@pcx-agency/design-system/components/scroll-area";
import { useState } from "react";
import type { UIEvent } from "react";

import { avatarPeople } from "./avatar-data";
import { PersonAvatar } from "./avatar-person";
import { Readouts } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead } from "./screen";
import { ChangeLines } from "./scroll-area-changes";
import { changesForScroll, wordsForScroll } from "./scroll-area-data";
import { Section } from "./section";

const { title, line, action } = wordsForScroll.inUse;

// The avatar of a person of the project, by the name a change gives.
const personNamed = function personNamed(name: string) {
  return avatarPeople.find((person) => person.name === name) ?? avatarPeople[0];
};

// Where the list stands, in words, from how far its viewport has scrolled.
const positionOf = function positionOf(viewport: HTMLElement): string {
  const room = viewport.scrollHeight - viewport.clientHeight;
  if (viewport.scrollTop <= 0) {
    return "Top of the list";
  }
  return viewport.scrollTop >= room - 1
    ? "End of the list"
    : "Middle of the list";
};

// The changes to the project in a panel of fixed height, which scrolls inside itself, so the
// rest of the page keeps its place. The two lines of the panel belong to the panel, so they stay
// while the rows move. The position of the list and the answer of the button are read out.
export const InUseForScroll = function InUseForScroll() {
  const [position, setPosition] = useState<string>(readoutWords.none);
  const [reviewed, setReviewed] = useState<string>(readoutWords.notYet);

  // Scroll events don't bubble, so the capture phase of the panel hears the viewport inside it.
  const heard = function heard(event: UIEvent<HTMLDivElement>) {
    if (event.target instanceof HTMLElement) {
      setPosition(positionOf(event.target));
    }
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="The changes to one project in a panel of fixed height. Scroll it to read the older changes, while the head above it stays where it is."
      head={
        <Readouts
          className="mt-7"
          items={[
            { label: "Last position", value: position },
            { label: "Reviewed", value: reviewed },
          ]}
        />
      }>
      <ScreenHead title={title} text={line}>
        <Button size="small" onClick={() => setReviewed("Yes")}>
          {action}
        </Button>
      </ScreenHead>
      {/* The height puts the bottom edge under the name of a change, so the edge cuts no word:
          four changes and a name on a wide screen, three and a name on a phone. */}
      <div onScrollCapture={heard}>
        <AreaForScroll
          label="Changes since the last handover"
          className="h-91 w-full max-phone:h-98">
          <ul className="dash-between">
            {changesForScroll.map((change) => (
              <li
                key={change.name}
                className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                <PersonAvatar
                  person={personNamed(change.editor)}
                  size="small"
                  isNamed={false}
                  hasPicture
                />
                <ChangeLines change={change} />
              </li>
            ))}
          </ul>
        </AreaForScroll>
      </div>
    </Section>
  );
};
