"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@pcx-agency/design-system/components/item";
import { useState } from "react";

import {
  draftAgainDone,
  draftAgainLabel,
  pageListWords as words,
  websitePages,
} from "./item-data";
import type { PageState } from "./item-data";
import { ItemMark } from "./item-marks";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead } from "./screen";
import { Section } from "./section";

type States = Readonly<Record<string, PageState>>;

// Every page in the state the story gives it.
const startStates: States = Object.fromEntries(
  websitePages.map((page) => [page.name, page.state]),
);

// The pages of the website in the sample tool, each in the state the story gives it: two wait
// for the review of the client and two are drafts. Each row says where its page stands, and its
// button publishes the page or makes a published page a draft again. The head publishes every
// page at once. Nothing leaves the page: the action taken last is read out beside the list.
export const ItemInUse = function ItemInUse() {
  const [states, setStates] = useState<States>(startStates);
  const [last, setLast] = useState<string>(readoutWords.none);
  const hasUnpublished = websitePages.some(
    (page) => states[page.name] !== "published",
  );

  const toggle = function toggle(name: string) {
    if (states[name] === "published") {
      setStates({ ...states, [name]: "draft" });
      setLast(draftAgainDone(name));
    } else {
      setStates({ ...states, [name]: "published" });
      setLast(`${words.published} ${name}`);
    }
  };

  const makeEveryPageLive = function makeEveryPageLive() {
    setStates(
      Object.fromEntries(websitePages.map((page) => [page.name, "published"])),
    );
    setLast(words.everyDone);
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="The pages of a website in the tool of the team. A button at the end of each row publishes its page or makes it a draft again."
      head={
        <Readout label={words.label} className="mt-7">
          {last}
        </Readout>
      }>
      <ScreenHead title={words.title} text={words.line}>
        <Button
          size="small"
          disabled={!hasUnpublished}
          onClick={makeEveryPageLive}>
          {words.all}
        </Button>
      </ScreenHead>
      <ItemGroup className="dash-top" aria-label={words.title}>
        {websitePages.map((page) => {
          const state = states[page.name] ?? page.state;
          const isPublished = state === "published";
          return (
            <Item key={page.name}>
              <ItemMedia>
                <ItemMark name="file" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{page.name}</ItemTitle>
                <ItemDescription>{words.lines[state]}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button
                  variant="ghost"
                  color="ink"
                  size="small"
                  className="-mr-3"
                  aria-label={
                    isPublished
                      ? draftAgainLabel(page.name)
                      : `${words.publish} ${page.name}`
                  }
                  onClick={() => toggle(page.name)}>
                  {isPublished ? words.draftAgain : words.publish}
                </Button>
              </ItemActions>
            </Item>
          );
        })}
      </ItemGroup>
    </Section>
  );
};
