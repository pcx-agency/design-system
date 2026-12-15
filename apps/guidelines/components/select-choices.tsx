import {
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
} from "@pcx.agency/design-system/components/select";
import { Fragment } from "react";

import { projectStory } from "./project-story";

type TypeChoicesProps = {
  // The value of a row that can't be chosen, to show the disabled row.
  valueDisabled?: string;
};

// The rows of the project type: two groups under their names, with a line between them. The
// pieces of the page that open this panel share it.
export const TypeChoices = function TypeChoices({
  valueDisabled,
}: TypeChoicesProps) {
  return projectStory.type.groups.map((group, index) => (
    <Fragment key={group.name}>
      {index > 0 ? <SelectSeparator /> : null}
      <SelectGroup>
        <SelectGroupLabel>{group.name}</SelectGroupLabel>
        {group.choices.map((choice) => (
          <SelectItem
            key={choice.value}
            value={choice.value}
            disabled={choice.value === valueDisabled}>
            {choice.label}
          </SelectItem>
        ))}
      </SelectGroup>
    </Fragment>
  ));
};
