"use client";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@pcx.agency/design-system/components/navigation-menu";
import type { ReactNode } from "react";

import { focusHeld } from "./focus-held";
import {
  navigationMenuPanels,
  navigationMenuPlainLink,
  navigationMenuStates,
} from "./navigation-menu-data";
import type { NavigationMenuState } from "./navigation-menu-data";
import { Row } from "./row";
import { stayOnPage } from "./sample-link";
import { Section } from "./section";

// The narrow panel, which every trigger of this list opens.
const panel = navigationMenuPanels.at(-1);

type SpecimenProps = {
  name: string;
  isDisabled?: boolean;
  // The classes that hold the trigger in a state, so it shows without a pointer.
  held?: string;
};

// A menu of one trigger that shows one state. A held one is a picture: its row is a picture
// row, so nothing in it takes the focus or a press.
const Specimen = function Specimen({
  name,
  isDisabled = false,
  held = "",
}: SpecimenProps) {
  return (
    <NavigationMenu label={`Sample, ${name.toLowerCase()}`}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger disabled={isDisabled} className={held}>
            {panel?.name}
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            {panel?.entries.map((entry) => (
              <NavigationMenuLink
                key={entry.key}
                href={entry.href}
                description={entry.description}
                onClick={stayOnPage}>
                {entry.name}
              </NavigationMenuLink>
            ))}
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};

const controls: Record<NavigationMenuState["key"], ReactNode> = {
  rest: <Specimen name="Rest" />,
  hover: <Specimen name="Hover" held="bg-ink/quiet" />,
  // The look of a trigger whose panel is open: the wash stays and the chevron points up. The
  // panel itself has the figure and the live examples, so the row stays as narrow as the rest.
  open: <Specimen name="Open" held="bg-ink/quiet [&_svg]:-rotate-90" />,
  focus: <Specimen name="Focus" held={focusHeld} />,
  current: (
    <NavigationMenu label="Sample, current page">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink
            href={navigationMenuPlainLink.href}
            active
            onClick={stayOnPage}>
            {navigationMenuPlainLink.name}
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
  disabled: <Specimen name="Disabled" isDisabled />,
};

// The states of an item of the bar. The rest, the current page and the disabled ones are live,
// and the rest one opens the real panel. The hover, the open and the focus ones are pictures:
// held, so they show without a pointer or the keyboard. Every row takes the width of a button,
// so the names of the states stand in one line down the list.
export const NavigationMenuStates = function NavigationMenuStates() {
  return (
    <Section
      id="states"
      title="States"
      text="What an item of the bar shows at rest, under the pointer, while its panel is open, from the keyboard, on the current page and when it can’t be pressed.">
      <ul className="dash-between">
        {navigationMenuStates.map((state) => (
          <Row
            key={state.key}
            width="large"
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture={["hover", "open", "focus"].includes(state.key)}>
            {controls[state.key]}
          </Row>
        ))}
      </ul>
    </Section>
  );
};
