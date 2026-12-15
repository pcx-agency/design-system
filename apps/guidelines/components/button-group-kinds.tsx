import { Button } from "@pcx.agency/design-system/components/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@pcx.agency/design-system/components/button-group";
import { IconChevron } from "@pcx.agency/design-system/components/icons";
import { Input } from "@pcx.agency/design-system/components/input";
import { Label } from "@pcx.agency/design-system/components/label";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@pcx.agency/design-system/components/menu";

import { projectStory } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";

const { address, invite, send } = projectStory;

// A field with its label: both take one width, as close together as a stacked field puts them.
const field = "grid w-96 max-w-full gap-2";

// The button group in the ways it is used: outline buttons, a filled button with a menu, an
// input with a button, a cell of words and a column. Each example is a real control of the
// story, named for what it does. Every example stands in the middle of its column at its own
// width, like the menus of the reference page, so the middles run down one line. The two
// fields take one width, so their edges line up too, and each label stands over its field.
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
          description="Actions on one project, joined into one shape. The line between two neighbors is drawn once, so it is never twice as thick."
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
          description="The main action, with a menu of the other ways to do it. Two fills would run together, so a separator stands between them."
          code="<ButtonGroupSeparator />">
          <ButtonGroup aria-label={send}>
            <Button>{send}</Button>
            <ButtonGroupSeparator />
            <Menu>
              <MenuTrigger
                render={<Button size="icon" aria-label="More ways to save" />}>
                <IconChevron className="rotate-90" />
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
          description="A field with the one action that belongs to it. The input takes the room that is left, and the button keeps its own width."
          code="<Input />">
          <div className={field}>
            <Label for="button-group-invite">{invite.label}</Label>
            <ButtonGroup className="w-full" aria-label={invite.label}>
              <Input
                id="button-group-invite"
                readOnly
                defaultValue={invite.value}
              />
              <Button variant="outline">Copy</Button>
            </ButtonGroup>
          </div>
        </Row>
        <Row
          width="field-large"
          name="A cell of words"
          description="Fixed words before or after a field, such as the start and the end of an address. The cell is quiet and takes the height of the input."
          code="<ButtonGroupText>">
          <div className={field}>
            <Label for="button-group-address">{address.label}</Label>
            <ButtonGroup className="w-full" aria-label={address.label}>
              <ButtonGroupText>{address.before}</ButtonGroupText>
              <Input
                id="button-group-address"
                inputMode="url"
                defaultValue={address.value}
              />
              <ButtonGroupText>{address.after}</ButtonGroupText>
            </ButtonGroup>
          </div>
        </Row>
        <Row
          width="field-large"
          name="Vertical"
          description="The same actions in a column, for a narrow side panel. The group joins the sides above and below instead."
          code='orientation="vertical"'>
          <ButtonGroup
            className="w-40"
            orientation="vertical"
            aria-label="Project actions">
            <Button variant="outline">Preview</Button>
            <Button variant="outline">Share</Button>
            <Button variant="outline">Archive</Button>
          </ButtonGroup>
        </Row>
      </ul>
    </Section>
  );
};
