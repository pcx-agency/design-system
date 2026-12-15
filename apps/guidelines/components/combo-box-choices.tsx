"use client";

import {
  ComboBoxContent,
  ComboBoxEmpty,
  ComboBoxGroup,
  ComboBoxGroupLabel,
  ComboBoxItem,
  ComboBoxList,
  ComboBoxSeparator,
} from "@pcx.agency/design-system/components/combo-box";
import type { ComboBoxContentProps } from "@pcx.agency/design-system/components/combo-box";
import { Fragment } from "react";

import type { Choice, ChoiceGroup } from "./combo-box-data";
import { projectWords, typeWords } from "./combo-box-data";

type PropsForChoicePanel = Omit<ComboBoxContentProps, "children"> & {
  // The words the panel says when nothing matches.
  empty?: string;
  // The classes of a row, by its value, so a picture can hold one row in a state.
  rowClasses?: Readonly<Record<string, string>>;
};

// The panel of the projects: the words for nothing found, then a row for each project Base UI
// found. The examples of the page that choose a project share it.
export const ProjectPanel = function ProjectPanel({
  empty = projectWords.empty,
  rowClasses = {},
  ...props
}: PropsForChoicePanel) {
  return (
    <ComboBoxContent {...props}>
      <ComboBoxEmpty>{empty}</ComboBoxEmpty>
      <ComboBoxList>
        {(item: Choice) => (
          <ComboBoxItem
            key={item.value}
            value={item}
            className={rowClasses[item.value]}>
            {item.label}
          </ComboBoxItem>
        )}
      </ComboBoxList>
    </ComboBoxContent>
  );
};

// The panel of the types of a project: each group under its name, with a line between two
// groups, and the words for nothing found.
export const TypePanel = function TypePanel({
  empty = typeWords.empty,
  ...props
}: PropsForChoicePanel) {
  return (
    <ComboBoxContent {...props}>
      <ComboBoxEmpty>{empty}</ComboBoxEmpty>
      <ComboBoxList>
        {(group: ChoiceGroup, index: number) => (
          <Fragment key={group.value}>
            {index > 0 ? <ComboBoxSeparator /> : null}
            <ComboBoxGroup items={group.items}>
              <ComboBoxGroupLabel>{group.value}</ComboBoxGroupLabel>
              {group.items.map((item) => (
                <ComboBoxItem key={item.value} value={item}>
                  {item.label}
                </ComboBoxItem>
              ))}
            </ComboBoxGroup>
          </Fragment>
        )}
      </ComboBoxList>
    </ComboBoxContent>
  );
};
