"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyMedia,
  EmptyTitle,
} from "@pcx-agency/design-system/components/empty";
import { IconNote } from "@pcx-agency/design-system/components/icons";
import { useState } from "react";

import { commentWords } from "./empty-data";
import { Readout } from "./readout";
import { ScreenHead } from "./screen";
import { Section } from "./section";

// The comments screen of a project that has none yet. The head names the screen and invites the
// team, and the empty place under its dashed line says what will stand there. Its second action
// copies the invite link, and the main one adds a comment. Neither leaves the page: the action
// chosen last is read out beside the screen.
export const EmptyInUse = function EmptyInUse() {
  const [chosen, setChosen] = useState<string>(commentWords.none);

  return (
    <Section
      id="in-use"
      title="In use"
      text="The comments of a project that has none yet. The empty place fills the screen under its head, and its actions are the two ways to start."
      head={
        <Readout label={commentWords.label} className="mt-7">
          {chosen}
        </Readout>
      }>
      <ScreenHead title={commentWords.title} text={commentWords.line}>
        <Button
          size="small"
          variant="outline"
          color="ink"
          onClick={() => setChosen(commentWords.invite)}>
          {commentWords.invite}
        </Button>
      </ScreenHead>
      <div className="dash-top">
        <Empty>
          <EmptyMedia>
            <IconNote />
          </EmptyMedia>
          <EmptyTitle>{commentWords.empty.title}</EmptyTitle>
          <EmptyDescription>{commentWords.empty.text}</EmptyDescription>
          <EmptyContent>
            <Button
              variant="outline"
              color="ink"
              size="small"
              onClick={() => setChosen(commentWords.empty.copy)}>
              {commentWords.empty.copy}
            </Button>
            <Button
              size="small"
              onClick={() => setChosen(commentWords.empty.add)}>
              {commentWords.empty.add}
            </Button>
          </EmptyContent>
        </Empty>
      </div>
    </Section>
  );
};
