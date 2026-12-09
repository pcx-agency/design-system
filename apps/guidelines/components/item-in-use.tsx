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
import { ItemMark } from "./item-marks";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead } from "./screen";
import { Section } from "./section";

// The pages of the website in the sample tool. Each row says whether its page is published,
// and its button publishes a draft or makes a published page a draft again. The head publishes
// every draft at once. Nothing leaves the page: the action taken last is read out beside the
// list.
export const ItemInUse = function ItemInUse() {
  const [published, setPublished] = useState<ReadonlySet<string>>(
    () =>
      new Set(
        websitePages
          .filter((page) => page.isPublished)
          .map((page) => page.name),
      ),
  );
  const [last, setLast] = useState<string>(readoutWords.none);
  const hasDrafts = websitePages.some((page) => !published.has(page.name));

  const toggle = function toggle(name: string) {
    const next = new Set(published);
    if (next.has(name)) {
      next.delete(name);
      setLast(draftAgainDone(name));
    } else {
      next.add(name);
      setLast(`${words.published} ${name}`);
    }
    setPublished(next);
  };

  const makeEveryPageLive = function makeEveryPageLive() {
    setPublished(new Set(websitePages.map((page) => page.name)));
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
        <Button size="small" disabled={!hasDrafts} onClick={makeEveryPageLive}>
          {words.all}
        </Button>
      </ScreenHead>
      <ItemGroup className="dash-top" aria-label={words.title}>
        {websitePages.map((page) => {
          const isPublished = published.has(page.name);
          return (
            <Item key={page.name}>
              <ItemMedia>
                <ItemMark name="file" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{page.name}</ItemTitle>
                <ItemDescription>
                  {isPublished ? words.live : words.draft}
                </ItemDescription>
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
