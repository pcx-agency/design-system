"use client";

import {
  ComboBox,
  ComboBoxInput,
} from "@pcx.agency/design-system/components/combo-box";
import { Field } from "@pcx.agency/design-system/components/field";
import type { ReactNode } from "react";

import { ProjectPanel } from "./combo-box-choices";
import type { StateRow } from "./combo-box-data";
import {
  comboBoxStates,
  comboBoxStatuses,
  projectItem,
  projectItems,
  projectWords,
} from "./combo-box-data";
import { ComboBoxHeld } from "./combo-box-held";
import { focusHeld } from "./focus-held";
import { Row } from "./row";
import { StateLists } from "./state-lists";

type SpecimenProps = {
  isDisabled?: boolean;
  // The classes that hold the field in a state, so it shows without a pointer or a key.
  held?: string;
};

// A combo box of a project in its field, in one state. A held one is for the eye only: its
// row is a picture, which takes no press and no key.
const Specimen = function Specimen({
  isDisabled = false,
  held = "",
}: SpecimenProps) {
  return (
    <Field label={projectWords.label} disabled={isDisabled}>
      <ComboBox
        items={projectItems}
        defaultValue={isDisabled ? projectItem("studio") : undefined}
        disabled={isDisabled}>
        <ComboBoxInput
          placeholder={projectWords.placeholder}
          className={held}
        />
        <ProjectPanel />
      </ComboBox>
    </Field>
  );
};

const controls: Record<StateRow["key"], ReactNode> = {
  rest: <Specimen />,
  hover: <ComboBoxHeld kind="hover" />,
  focus: <Specimen held={`pointer-events-none ${focusHeld}`} />,
  open: <ComboBoxHeld kind="open" />,
  disabled: <Specimen isDisabled />,
};

// The rows that are pictures: the focus, held without the keyboard, and the panel, held open.
const pictures: readonly StateRow["key"][] = ["hover", "focus", "open"];

// The states and the statuses of the combo box. The rest and the disabled states are live, and
// the others are held, so each shows the state its name says. Every status is the field itself,
// which draws the line, the mark and the words of its status together.
export const ComboBoxStates = function ComboBoxStates() {
  return (
    <StateLists
      text="What the field shows at rest, under the pointer, from the keyboard, open and when it can't be used, then in each status."
      states={comboBoxStates.map((state) => (
        <Row
          key={state.key}
          width="field"
          level={4}
          name={state.name}
          description={state.description}
          code={state.code}
          isPicture={pictures.includes(state.key)}>
          <div className="w-full">{controls[state.key]}</div>
        </Row>
      ))}
      statuses={comboBoxStatuses.map((status) => (
        <Row
          key={status.key}
          width="field"
          level={4}
          name={status.name}
          description={status.description}
          code={status.code}>
          <div className="w-full">
            <Field
              label={projectWords.label}
              status={status.key}
              message={status.message}>
              <ComboBox
                items={projectItems}
                defaultValue={
                  status.project === undefined
                    ? undefined
                    : projectItem(status.project)
                }>
                <ComboBoxInput placeholder={projectWords.placeholder} />
                <ProjectPanel />
              </ComboBox>
            </Field>
          </div>
        </Row>
      ))}
    />
  );
};
