"use client";

import { AvatarBadge } from "@pcx.agency/design-system/components/avatar";
import { Button } from "@pcx.agency/design-system/components/button";
import { useState } from "react";

import { avatarPeople } from "./avatar-data";
import { PersonAvatar } from "./avatar-person";
import { storyProjects } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";

// The words on the button of each row. Its name starts with them and adds whose role it is, so a
// person who speaks to the computer says what they see, and a screen reader hears whose role.
const changeRole = "Change role";

// The team of the sample project in a small tool. Each avatar stands beside the name in words,
// so it has no name of its own and a screen reader hears the person once. The name and the
// line under it stand close, as one block as tall as the avatar, with 20 pixels of line each.
// The point at the corner says that a person is active now, and the words under the name say
// it too. The action chosen last is read out beside the list.
export const AvatarInUse = function AvatarInUse() {
  const [chosen, setChosen] = useState<string>(readoutWords.none);

  return (
    <Section
      id="in-use"
      title="In use"
      text={`The team of the project ${storyProjects.studio.name}. Each avatar stands beside a name in words, so a screen reader hears the person once.`}
      head={
        <Readout label="Last action" className="mt-7">
          {chosen}
        </Readout>
      }>
      <ScreenHead
        title="Team"
        text={`The three people who work on ${storyProjects.studio.name}, with the role each one has.`}>
        <Button size="small" onClick={() => setChosen("Invite person")}>
          Invite person
        </Button>
      </ScreenHead>
      <ScreenList>
        {avatarPeople.map((person) => (
          <ScreenRow key={person.name}>
            <div className="flex min-w-0 items-center gap-4">
              <PersonAvatar person={person} isNamed={false}>
                {person.isActive ? <AvatarBadge /> : null}
              </PersonAvatar>
              <span className="grid min-w-0">
                <span className="text-body leading-5 text-ink">
                  {person.name}
                </span>
                <span className="text-small text-muted-ink">
                  {person.presence}
                </span>
              </span>
            </div>
            <Button
              variant="ghost"
              color="ink"
              size="small"
              className="-mr-3"
              aria-label={`${changeRole} for ${person.name}`}
              onClick={() => setChosen(`${changeRole}: ${person.name}`)}>
              {changeRole}
            </Button>
          </ScreenRow>
        ))}
      </ScreenList>
    </Section>
  );
};
