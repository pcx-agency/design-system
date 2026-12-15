"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import {
  Command,
  DialogForCommand,
  EmptyForCommand,
  InputForCommand,
  ListForCommand,
} from "@pcx.agency/design-system/components/command";
import { IconSearch } from "@pcx.agency/design-system/components/icons";
import { useMemo, useState } from "react";

import {
  dialogWords,
  groupsFrom,
  inUseWords,
  projectRows,
  wordsInSearch,
  actionsInTool,
} from "./command-data";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList, ScreenRow, RowWords } from "./screen";
import { Section } from "./section";

// The projects of the team in the sample tool, with one search for every action at the head of
// the list. The search goes to a project, found by its name or its type, starts a new project
// or a page, or opens the settings. Each row also opens its project with a button of its own,
// so the command is a shortcut and never the only way. The action run last is read out beside
// the list.
export const InUseForCommand = function InUseForCommand() {
  const [isOpen, setIsOpen] = useState(false);
  const [last, setLast] = useState<string>(readoutWords.none);
  const actions = useMemo(() => groupsFrom(actionsInTool, setLast), []);
  const [goTo] = actionsInTool;

  return (
    <Section
      id="in-use"
      title="In use"
      text="The projects of a team. One search reaches every project, starts a new one, or opens the settings, without a pointer."
      head={
        <Readout label={inUseWords.readout} className="mt-7">
          {last}
        </Readout>
      }>
      <ScreenHead title={inUseWords.title} text={inUseWords.line}>
        <Button size="small" onClick={() => setIsOpen(true)}>
          <IconSearch data-icon="inline-start" />
          {inUseWords.button}
        </Button>
      </ScreenHead>
      <ScreenList>
        {projectRows.map((project) => (
          <ScreenRow key={project.name}>
            <RowWords name={project.name} detail={project.detail} />
            <Button
              variant="ghost"
              color="ink"
              size="small"
              className="-mr-3"
              aria-label={`Open ${project.name}`}
              onClick={() => setLast(`${goTo?.label ?? ""}: ${project.name}`)}>
              Open
            </Button>
          </ScreenRow>
        ))}
      </ScreenList>
      <DialogForCommand
        open={isOpen}
        onOpenChange={setIsOpen}
        title={dialogWords.title}
        description={inUseWords.line}>
        <Command items={actions}>
          <InputForCommand
            label={wordsInSearch.label}
            placeholder={inUseWords.placeholder}
          />
          <ListForCommand label={wordsInSearch.list} />
          <EmptyForCommand>{inUseWords.empty}</EmptyForCommand>
        </Command>
      </DialogForCommand>
    </Section>
  );
};
