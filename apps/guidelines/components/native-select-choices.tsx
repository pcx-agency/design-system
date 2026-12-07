import {
  NativeSelectOption,
  NativeSelectOptionGroup,
} from "@pcx-agency/design-system/components/native-select";
import { Fragment } from "react";

import { projectStory } from "./project-story";

// The rows of the project type: a first row that asks for a choice, and two groups under their
// names. The pieces of the page that show this list share it.
export const NativeTypeChoices = function NativeTypeChoices() {
  const { type } = projectStory;
  return (
    <Fragment>
      <NativeSelectOption value="">{type.placeholder}</NativeSelectOption>
      {type.groups.map((group) => (
        <NativeSelectOptionGroup key={group.name} label={group.name}>
          {group.choices.map((choice) => (
            <NativeSelectOption key={choice.value} value={choice.value}>
              {choice.label}
            </NativeSelectOption>
          ))}
        </NativeSelectOptionGroup>
      ))}
    </Fragment>
  );
};
