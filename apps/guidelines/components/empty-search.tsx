"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyMedia,
  EmptyTitle,
} from "@pcx-agency/design-system/components/empty";
import { IconSearch } from "@pcx-agency/design-system/components/icons";
import { Input } from "@pcx-agency/design-system/components/input";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@pcx-agency/design-system/components/item";
import { useRef, useState } from "react";
import type { ChangeEvent } from "react";

import { filterWords } from "./empty-data";
import { teamProjects } from "./item-data";
import { inWords } from "./opening-facts";
import { Readout } from "./readout";
import { ScreenHead } from "./screen";
import { Section } from "./section";

// The six projects of the team, filtered by what is typed. The field starts with a word that
// no project holds, so the place shows at once. The count of the projects shown is read out
// beside the list, and that read-out stays in the page, so a screen reader always hears it
// change, down to "None". The place itself is a status too, which some screen readers announce
// as it appears. The action clears the search and returns the focus to the field.
export const EmptySearch = function EmptySearch() {
  const [query, setQuery] = useState<string>(filterWords.query);
  const field = useRef<HTMLInputElement>(null);
  const shown = teamProjects.filter((project) =>
    project.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const change = function change(event: ChangeEvent<HTMLInputElement>) {
    setQuery(event.target.value);
  };
  const clear = function clear() {
    setQuery("");
    field.current?.focus();
  };

  return (
    <Section
      id="search"
      title="Search"
      text="A search that finds nothing leaves an empty place in the list. The count beside it is read out as it changes, and the action clears the search."
      head={
        <Readout label={filterWords.readout} className="mt-7">
          {shown.length === 0 ? filterWords.none : inWords(shown.length)}
        </Readout>
      }>
      <ScreenHead title={filterWords.title} text={filterWords.line} isWideEnd>
        <div className="w-72 max-w-full max-narrow:w-full">
          <Input
            ref={field}
            type="search"
            aria-label={filterWords.label}
            value={query}
            onChange={change}
          />
        </div>
      </ScreenHead>
      {shown.length === 0 ? (
        <Empty variant="outline" isLive>
          <EmptyMedia>
            <IconSearch />
          </EmptyMedia>
          <EmptyTitle>{filterWords.empty.title}</EmptyTitle>
          <EmptyDescription>{filterWords.empty.text}</EmptyDescription>
          <EmptyContent>
            <Button variant="outline" size="small" onClick={clear}>
              {filterWords.empty.action}
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <ItemGroup className="dash-top">
          {shown.map((project) => (
            <Item key={project.name}>
              <ItemContent>
                <ItemTitle>{project.name}</ItemTitle>
                <ItemDescription>{project.detail}</ItemDescription>
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>
      )}
    </Section>
  );
};
