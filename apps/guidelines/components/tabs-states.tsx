import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@pcx-agency/design-system/components/tabs";
import { tabsMeasures as measures } from "@pcx-agency/design-system/measures/tabs";
import type { ReactNode } from "react";

import { focusHeld } from "./focus-held";
import { Row } from "./row";
import { Section } from "./section";
import { tabsFirst, tabsProject, tabsStates } from "./tabs-data";

type SpecimenProps = {
  name: string;
  // The tab that is current, or null when none is.
  value: string | null;
  isDisabled?: boolean;
  // The state the first tab is held in, for a row that only pictures it.
  held?: "hover" | "focus";
};

// The look of a held state, which the pointer or the keyboard would set.
const classesForHeld = { hover: "text-ink", focus: focusHeld } as const;

// A whole list of tabs, with no panel, whose first tab shows one state. A held state is for the
// eye only: the row that holds it is a picture, so it takes no pointer and stays out of the tab
// order. The focus stands inside the tab by the inset of the measures, where the part draws it.
const Specimen = function Specimen({
  name,
  value,
  isDisabled = false,
  held,
}: SpecimenProps) {
  return (
    <Tabs defaultValue={value} className="w-full">
      <TabsList aria-label={`Project sections, ${name.toLowerCase()}`}>
        {tabsProject.map((panel, index) => {
          const isFirst = index === 0;
          return (
            <TabsTrigger
              key={panel.value}
              value={panel.value}
              disabled={isDisabled && panel.value === "files"}
              className={isFirst && held ? classesForHeld[held] : ""}
              style={
                isFirst && held === "focus"
                  ? { outlineOffset: -measures.focusInset }
                  : undefined
              }>
              {panel.name}
            </TabsTrigger>
          );
        })}
      </TabsList>
    </Tabs>
  );
};

const controls: Record<string, ReactNode> = {
  rest: <Specimen name="Rest" value={null} />,
  hover: <Specimen name="Hover" value={null} held="hover" />,
  current: <Specimen name="Current" value={tabsFirst} />,
  focus: <Specimen name="Focus" value={null} held="focus" />,
  disabled: <Specimen name="Disabled" value="overview" isDisabled />,
};

// What a tab shows at rest, under the pointer, when it is current, from the keyboard and when
// it can't be pressed. The rest row is live, and the hover and the focus rows are held, so they
// show without a pointer or the keyboard.
export const TabsStates = function TabsStates() {
  return (
    <Section
      id="states"
      title="States"
      text="What a tab shows in each state, held in a whole list so it reads beside the tabs at rest.">
      <ul className="dash-between">
        {tabsStates.map((state) => (
          <Row
            key={state.key}
            width="full"
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture={state.key === "hover" || state.key === "focus"}>
            {controls[state.key]}
          </Row>
        ))}
      </ul>
    </Section>
  );
};
