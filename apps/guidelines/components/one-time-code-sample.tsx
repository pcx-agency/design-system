"use client";

import { oneTimeCodeCurrent } from "@pcx.agency/design-system/classes/one-time-code";
import { Field } from "@pcx.agency/design-system/components/field";
import {
  OneTimeCode,
  OneTimeCodeGroup,
  OneTimeCodeInput,
  OneTimeCodeSeparator,
} from "@pcx.agency/design-system/components/one-time-code";
import { Fragment } from "react";

import { focusHeld } from "./focus-held";
import { confirmation } from "./one-time-code-data";

type PropsForCodeSample = {
  // How many characters stand in each group: one group of six, or two groups of three.
  groups?: readonly number[];
  defaultValue?: string;
  isDisabled?: boolean;
  // The words of an error. The Field marks the code as wrong and says them under it.
  error?: string;
  // The character under the keyboard, for a picture of the focus: the code shows the focus
  // outline around it all, and this character shows the quiet field of the focus color.
  focusAt?: number;
};

// The one-time code in a Field, the way a project would build it. The Field names the first
// character with its label, which stays unseen here because the words beside the example name
// it, and the part names every other one. The examples of the page all take this, so they
// stand in the middle of their room and keep one structure.
export const CodeSample = function CodeSample({
  groups = [confirmation.length],
  defaultValue,
  isDisabled = false,
  error,
  focusAt,
}: PropsForCodeSample) {
  const length = groups.reduce((sum, count) => sum + count, 0);
  const starts = groups.map((_, place) =>
    groups.slice(0, place).reduce((sum, count) => sum + count, 0),
  );
  return (
    <Field
      label={confirmation.label}
      hasHiddenLabel
      status={error === undefined ? undefined : "error"}
      message={error}
      className="w-full items-center">
      <OneTimeCode
        length={length}
        defaultValue={defaultValue}
        disabled={isDisabled}
        className={focusAt === undefined ? undefined : focusHeld}>
        {groups.map((count, place) => (
          <Fragment key={`${starts[place]}-${count}`}>
            {place > 0 ? <OneTimeCodeSeparator /> : null}
            <OneTimeCodeGroup>
              {Array.from({ length: count }, (_, step) => {
                const index = (starts[place] ?? 0) + step;
                return (
                  <OneTimeCodeInput
                    key={index}
                    index={index}
                    className={
                      focusAt === index ? oneTimeCodeCurrent : undefined
                    }
                  />
                );
              })}
            </OneTimeCodeGroup>
          </Fragment>
        ))}
      </OneTimeCode>
    </Field>
  );
};
