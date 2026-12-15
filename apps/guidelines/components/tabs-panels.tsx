import { TabsContent } from "@pcx.agency/design-system/components/tabs";

import { Facts } from "./screen";
import type { WordsForTabsPanel } from "./tabs-data";

type TabsPanelsProps = {
  panels: readonly WordsForTabsPanel[];
  // The small panels of the figure: the small style, and less room between the lines.
  isCompact?: boolean;
  // Panels beside a column of tabs: the first line moves down to the middle of the first tab.
  isBeside?: boolean;
};

// An entry of a list: its name at the start and its note at the end, on one baseline. On a
// phone the note goes under the name when the two don't fit.
const classesForEntry =
  "flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1";

// The panels of a set of tabs, one for each tab, with a few facts or a short list in lines. The
// first line stands right under the room the tabs keep above their panel. Beside a column, a
// tab is 40 pixels tall and a line of the body style 26, so 8 pixels above the first line set
// its middle on the middle of the first tab, within a pixel. The room beside a column is narrow
// on a phone, so there a fact wraps as an entry does: what it holds goes under its term, whole,
// instead of breaking inside an address.
export const TabsPanels = function TabsPanels({
  panels,
  isCompact = false,
  isBeside = false,
}: TabsPanelsProps) {
  const room = isCompact ? "py-3" : "py-4";
  const size = isCompact ? "text-small" : "text-body";
  return panels.map((panel) => (
    <TabsContent
      key={panel.value}
      value={panel.value}
      className={isBeside ? "pt-2" : ""}>
      {panel.kind === "facts" && isBeside ? (
        <dl className="dash-between">
          {panel.lines.map((line) => (
            <div
              key={line.start}
              className={`${classesForEntry} py-4 first:pt-0 last:pb-0`}>
              <dt className="text-small text-muted-ink">{line.start}</dt>
              <dd className="min-w-0 text-body wrap-break-word text-ink">
                {line.end}
              </dd>
            </div>
          ))}
        </dl>
      ) : panel.kind === "facts" ? (
        <Facts
          items={panel.lines.map((line) => ({
            term: line.start,
            value: line.end,
          }))}
          isCompact={isCompact}
        />
      ) : (
        <ul className="dash-between">
          {panel.lines.map((line) => (
            <li
              key={line.start}
              className={`${classesForEntry} ${room} first:pt-0 last:pb-0`}>
              <span className={`min-w-0 text-ink ${size}`}>{line.start}</span>
              <span className="text-small text-muted-ink">{line.end}</span>
            </li>
          ))}
        </ul>
      )}
    </TabsContent>
  ));
};
