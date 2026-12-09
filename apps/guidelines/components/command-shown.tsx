"use client";

import {
  Command,
  EmptyForCommand,
  InputForCommand,
  ListForCommand,
} from "@pcx-agency/design-system/components/command";
import type { ActionsForCommand } from "@pcx-agency/design-system/components/command";
import { useMemo } from "react";

import {
  actionsFrom,
  actionsOneDisabled,
  actionsKeyed,
  actionsInGroups,
  actionsMarked,
  groupsFrom,
  projectActions,
  projectActionsMarked,
  wordsInSearch,
} from "./command-data";

// The actions each command of the page shows.
export type ListForShown =
  "project" | "projectMarked" | "groups" | "icons" | "keys" | "disabled";

// The height of each command, so it keeps its size while a person types and its rows go. A row
// is 40 pixels, a label 32, and a line takes nine with its room. The input, the room of the list
// and the frame add 58. A change to the Command's measures changes these.
const heights: Record<ListForShown, string> = {
  project: "h-44.5",
  projectMarked: "h-44.5",
  groups: "h-[291px]",
  icons: "h-44.5",
  keys: "h-44.5",
  disabled: "h-44.5",
};

const doNothing = function doNothing() {
  return undefined;
};

type PropsForShownForCommand = {
  list: ListForShown;
  // Words in the search from the start, for the picture of a state.
  defaultValue?: string;
  // Whether the first row that matches is highlighted, as the command does by default.
  isHighlighted?: boolean;
  // What the page does when an action runs, such as a read-out of its label.
  onRun?: (label: string) => void;
};

// A command standing in the page, live: its input, its rows and its words for nothing found,
// 320 pixels wide, or the width of the room on a phone.
export const ShownForCommand = function ShownForCommand({
  list,
  defaultValue,
  isHighlighted = true,
  onRun = doNothing,
}: PropsForShownForCommand) {
  const items: ActionsForCommand = useMemo(() => {
    if (list === "groups") {
      return groupsFrom(actionsInGroups, onRun);
    }
    const words = {
      project: projectActions,
      projectMarked: projectActionsMarked,
      icons: actionsMarked,
      keys: actionsKeyed,
      disabled: actionsOneDisabled,
    }[list];
    return actionsFrom(words, onRun);
  }, [list, onRun]);

  return (
    <Command
      items={items}
      defaultValue={defaultValue}
      autoHighlight={isHighlighted ? "always" : false}
      className={`w-80 max-w-full ${heights[list]}`}>
      <InputForCommand
        label={wordsInSearch.label}
        placeholder={wordsInSearch.placeholder}
      />
      <ListForCommand label={wordsInSearch.list} />
      <EmptyForCommand>{wordsInSearch.empty}</EmptyForCommand>
    </Command>
  );
};
