import { Button } from "@pcx-agency/design-system/components/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@pcx-agency/design-system/components/button-group";
import { Input } from "@pcx-agency/design-system/components/input";
import { Label } from "@pcx-agency/design-system/components/label";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@pcx-agency/design-system/components/menu";
import { ChevronDown } from "lucide-react";

import { projectStory } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";

const { address, invite, send } = projectStory;

// The button group in the ways it is used: outline buttons, a filled button with a menu, an
// input with a button, a cell of words and a column. Each example is a real control of the
// story, named for what it does.
export const ButtonGroupKinds = function ButtonGroupKinds() {
  return (
    <Section
      id="kinds"
      title="Kinds"
      text="The group joins what it holds. A field in it gives its focus outline to the whole group.">
      <ul className="dash-between">
        <Row
          width="field-large"
          name="Outline buttons"
          description="The line between two is drawn once."
          code='variant="outline"'>
          <ButtonGroup aria-label="Project actions">
            <Button variant="outline">Preview</Button>
            <Button variant="outline">Share</Button>
            <Button variant="outline">Archive</Button>
          </ButtonGroup>
        </Row>
        <Row
          width="field-large"
          name="A filled button and a menu"
          description="Two fills would run together, so a separator stands between them."
          code="<ButtonGroupSeparator>">
          <ButtonGroup aria-label={send}>
            <Button>{send}</Button>
            <ButtonGroupSeparator />
            <Menu>
              <MenuTrigger
                render={<Button size="icon" aria-label="More ways to save" />}>
                <ChevronDown aria-hidden="true" />
              </MenuTrigger>
              <MenuContent align="end">
                <MenuItem>Save as a draft</MenuItem>
                <MenuItem>Save a copy</MenuItem>
              </MenuContent>
            </Menu>
          </ButtonGroup>
        </Row>
        <Row
          width="field-large"
          name="An input and a button"
          description="The input takes the room that is left."
          code="<Input />"
          above={<Label for="button-group-invite">{invite.label}</Label>}>
          <ButtonGroup className="w-full" aria-label={invite.label}>
            <Input
              id="button-group-invite"
              readOnly
              defaultValue={invite.value}
            />
            <Button variant="outline">Copy</Button>
          </ButtonGroup>
        </Row>
        <Row
          width="field-large"
          name="A cell of words"
          description="A quiet cell at the height of the input beside it."
          code="<ButtonGroupText>"
          above={<Label for="button-group-address">{address.label}</Label>}>
          <ButtonGroup className="w-full" aria-label={address.label}>
            <ButtonGroupText>{address.before}</ButtonGroupText>
            <Input
              id="button-group-address"
              inputMode="url"
              defaultValue={address.value}
            />
            <ButtonGroupText>{address.after}</ButtonGroupText>
          </ButtonGroup>
        </Row>
        <Row
          width="field-large"
          isTall
          name="Vertical"
          description="A column joins the sides above and below."
          code='orientation="vertical"'>
          <ButtonGroup orientation="vertical" aria-label="Project actions">
            <Button variant="outline">Preview</Button>
            <Button variant="outline">Share</Button>
            <Button variant="outline">Archive</Button>
          </ButtonGroup>
        </Row>
      </ul>
    </Section>
  );
};
