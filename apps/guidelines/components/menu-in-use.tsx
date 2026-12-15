"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { IconMore } from "@pcx.agency/design-system/components/icons";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@pcx.agency/design-system/components/menu";
import { useState } from "react";

import { pagesInUse, pagesInUseWords as words } from "./menu-data";
import type { PageState } from "./menu-data";
import { inWords } from "./opening-facts";
import { projectStates, storyCounts } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";

// The words over the list, with the count of the pages that wait for a review in words.
const summary = function summary(waiting: number): string {
  const all = storyCounts.pages.words;
  if (waiting === 0) {
    return `No page of ${words.website} waits for a review now.`;
  }
  if (waiting === pagesInUse.length) {
    return `All ${all} pages of ${words.website} wait for a review.`;
  }
  const verb = waiting === 1 ? "waits" : "wait";
  return `${inWords(waiting)} of the ${all} pages of ${words.website} ${verb} for a review.`;
};

// The pages of a website in the sample tool, each with its state and a menu at the end of its
// row. The menu does the work for real: it sends a page to review or moves it back to a draft,
// and the state of the row and the words over the list change at once. The row that would move
// a page to the state it is in already can't be used, so it stays in the menu, half as strong.
// The row chosen last is read out beside the screen.
export const MenuInUse = function MenuInUse() {
  const [states, setStates] = useState<Record<string, PageState>>(() =>
    Object.fromEntries(pagesInUse.map((page) => [page.name, page.state])),
  );
  const [chosen, setChosen] = useState<string>(readoutWords.none);
  const waiting = pagesInUse.filter(
    (page) => states[page.name] === projectStates.review,
  ).length;

  const move = function move(name: string, state: PageState, row: string) {
    setStates((current) => ({ ...current, [name]: state }));
    setChosen(`${row}: ${name}`);
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="The pages of a website in the sample tool. The menu at the end of a row sends the page to review or back to a draft, and the row that doesn't apply stays half as strong."
      head={
        <Readout label={readoutWords.row} className="mt-7">
          {chosen}
        </Readout>
      }>
      <ScreenHead title={words.title} text={summary(waiting)} isLive />
      <ScreenList>
        {pagesInUse.map((page) => {
          const state = states[page.name] ?? page.state;
          return (
            <ScreenRow key={page.name}>
              <span className="grid gap-1">
                <span className="text-body text-ink">{page.name}</span>
                <span className="text-small text-muted-ink">
                  {page.address}
                </span>
              </span>
              <span className="flex items-center gap-4">
                <span className="label">{state}</span>
                <Menu>
                  <MenuTrigger
                    render={
                      <Button
                        variant="ghost"
                        color="ink"
                        size="icon"
                        className="-mr-3"
                        aria-label={`Actions for the page ${page.name}`}
                      />
                    }>
                    <IconMore />
                  </MenuTrigger>
                  <MenuContent align="end">
                    <MenuItem
                      onClick={() =>
                        setChosen(`${words.preview}: ${page.name}`)
                      }>
                      {words.preview}
                    </MenuItem>
                    <MenuSeparator />
                    <MenuItem
                      disabled={state === projectStates.review}
                      onClick={() =>
                        move(page.name, projectStates.review, words.review)
                      }>
                      {words.review}
                    </MenuItem>
                    <MenuItem
                      disabled={state === projectStates.draft}
                      onClick={() =>
                        move(page.name, projectStates.draft, words.draft)
                      }>
                      {words.draft}
                    </MenuItem>
                  </MenuContent>
                </Menu>
              </span>
            </ScreenRow>
          );
        })}
      </ScreenList>
    </Section>
  );
};
