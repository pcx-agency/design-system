import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@pcx-agency/design-system/components/tabs";

import { inWords } from "./opening-facts";
import { Row } from "./row";
import { Section } from "./section";
import { tabsFirst, tabsLooks, tabsProject } from "./tabs-data";

// The number of looks the list draws. The pill look stands in a row and in a column, so the
// rows outnumber the looks.
const looks = new Set(tabsLooks.map((look) => look.variant)).size;

// Each look of the list, one row each, built the same way: the three tabs of a project, live,
// then the name of the look, when it fits, and its code. The tabs have no panels here, so the
// row shows the list alone, in the middle of its column.
export const TabsLooks = function TabsLooks() {
  return (
    <Section
      id="looks"
      title="Looks"
      text={`${inWords(looks)} looks, set once on the list with its variant. The tabs and the mark of the current tab take the look of their list.`}>
      <ul className="dash-between">
        {tabsLooks.map((look) => (
          <Row
            key={look.key}
            width="panel"
            name={look.name}
            description={look.description}
            code={look.code}>
            <Tabs defaultValue={tabsFirst} orientation={look.orientation}>
              <TabsList
                variant={look.variant}
                aria-label={`Project sections, ${look.name.toLowerCase()}`}>
                {tabsProject.map((panel) => (
                  <TabsTrigger key={panel.value} value={panel.value}>
                    {panel.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
