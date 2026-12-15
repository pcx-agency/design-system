"use client";

import {
  IconCheck,
  IconSearch,
} from "@pcx.agency/design-system/components/icons";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@pcx.agency/design-system/components/input-group";
import { Label } from "@pcx.agency/design-system/components/label";
import { inputGroupMeasures } from "@pcx.agency/design-system/measures/input-group";
import { useEffect, useRef, useState } from "react";

import { projectStory } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";
import { actionIcons } from "./story-marks";

const { search, address, invite } = projectStory;

// The input group in three ways: with a mark, with words and with a button. Each example is a
// field of the story, with its label.
export const InputGroupKinds = function InputGroupKinds() {
  const [isCopied, setIsCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async function copy() {
    try {
      await navigator.clipboard.writeText(invite.value);
      setIsCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setIsCopied(false), 1600);
    } catch {
      // The browser refused the clipboard. The link stays in the field to copy by hand.
      setIsCopied(false);
    }
  };

  return (
    <Section
      id="kinds"
      title="Kinds"
      text="One line around the input and its add-ons. Press anywhere in the line and the input takes the focus.">
      <ul className="dash-between">
        <Row
          width="field-large"
          name="An icon"
          description="An icon at the start says what the field is for before a word is typed. It takes the muted ink, so the words stay the first thing a person reads."
          code="<InputGroupAddon>"
          above={<Label for="input-group-search">{search.label}</Label>}>
          <InputGroup>
            <InputGroupAddon>
              <IconSearch />
            </InputGroupAddon>
            <InputGroupInput
              id="input-group-search"
              type="search"
              placeholder={search.placeholder}
            />
          </InputGroup>
        </Row>
        <Row
          width="field-large"
          name="Words before and after"
          description="A few fixed words on either side, such as the start and the end of an address. What is typed stands between them, so a person types only the part that changes."
          code="<InputGroupText>"
          above={<Label for="input-group-address">{address.label}</Label>}>
          <InputGroup>
            <InputGroupAddon>
              <InputGroupText>{address.before}</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput
              id="input-group-address"
              inputMode="url"
              defaultValue={address.value}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupText>{address.after}</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        </Row>
        <Row
          width="field-large"
          name="A button"
          description={`A button inside the line acts on what the field holds, such as a copy of a link. It stands ${inputGroupMeasures.buttonInset} pixels from the edge of the line.`}
          code="<InputGroupButton>"
          above={<Label for="input-group-invite">{invite.label}</Label>}>
          <InputGroup>
            <InputGroupInput
              id="input-group-invite"
              readOnly
              defaultValue={invite.value}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton onClick={copy} aria-live="polite">
                {isCopied ? (
                  <IconCheck data-icon="inline-start" />
                ) : (
                  <actionIcons.copy data-icon="inline-start" />
                )}
                {isCopied ? "Copied" : "Copy"}
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </Row>
      </ul>
    </Section>
  );
};
