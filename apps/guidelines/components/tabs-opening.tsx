import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@pcx.agency/design-system/components/tabs";
import { tabsMeasures as measures } from "@pcx.agency/design-system/measures/tabs";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { tabsFirst, tabsProject } from "./tabs-data";
import { TabsPanels } from "./tabs-panels";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Tab", detail: `${measures.tab.height}px` },
  { term: "Line", detail: `${measures.indicator}px` },
  { term: "Motion", detail: `${measures.motion}ms` },
];

export const TabsOpening = function TabsOpening() {
  return (
    <Opening
      title="Tabs"
      lead={
        <Fragment>
          A row of tabs that shows <Highlight>one panel at a time</Highlight>.
          The current tab stands on a line in Electric Blue, which slides to the
          tab a person picks.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="Overview, current">
          <div className="w-md max-w-full">
            <Tabs defaultValue={tabsFirst}>
              <TabsList aria-label="Project sections">
                {tabsProject.map((panel) => (
                  <TabsTrigger key={panel.value} value={panel.value}>
                    {panel.name}
                  </TabsTrigger>
                ))}
              </TabsList>
              <TabsPanels panels={tabsProject} isCompact />
            </Tabs>
          </div>
        </PartFigure>
      }
    />
  );
};
