"use client";

import {
  SideBar,
  SideBarButton,
  SideBarContent,
  SideBarGroup,
  SideBarGroupLabel,
  SideBarItem,
  SideBarList,
  SideBarProvider,
} from "@pcx.agency/design-system/components/side-bar";

import { ExampleIconArchive } from "./example-icons";
import { focusHeld } from "./focus-held";
import type { SideBarState } from "./side-bar-data";
import {
  archiveRow,
  groupNames,
  projectRows,
  sideBarLabel,
  sideBarStates,
} from "./side-bar-data";
import { StudioRows } from "./side-bar-navigation";
import { StatesSection } from "./states-section";

// The classes that hold the first row in its state, so it shows without a pointer or the
// keyboard. The focus outline stands inside the row, as the part draws it.
const held: Record<SideBarState["key"], string> = {
  rest: "",
  hover: "bg-ink/quiet text-ink",
  focus: `${focusHeld} -outline-offset-2`,
  pressed: "bg-ink/strong text-ink",
  current: "",
  disabled: "",
};

// The states of a row, each in a short side bar of the projects, whose first row holds the
// state, or whose last row, the archive, can't be used. The side bar stands in a box of fixed
// height with a quiet line and a corner, which plays its window. The rest row is live, so point
// at it or reach it with the Tab key. The archive is a button the studio can't press until it
// archives a project.
export const SideBarStates = function SideBarStates() {
  return (
    <StatesSection
      text="What a row shows as a person uses it. One row of each side bar holds its state, and each state is told by more than its color alone."
      width="panel"
      states={sideBarStates}
      live="rest">
      {(state) => (
        <SideBarProvider className="h-46.5 w-auto">
          <SideBar
            label={`${sideBarLabel}, ${state.name.toLowerCase()}`}
            collapsible="none"
            className="rounded-control border border-line">
            <SideBarContent>
              <SideBarGroup>
                <SideBarGroupLabel>{groupNames.projects}</SideBarGroupLabel>
                <StudioRows
                  rows={projectRows.slice(0, state.key === "disabled" ? 2 : 3)}
                  current={state.key === "current" ? "studio" : undefined}
                  firstHeld={held[state.key]}
                />
                {state.key === "disabled" ? (
                  <SideBarList className="mt-1">
                    <SideBarItem>
                      <SideBarButton mark={<ExampleIconArchive />} disabled>
                        {archiveRow.name}
                      </SideBarButton>
                    </SideBarItem>
                  </SideBarList>
                ) : null}
              </SideBarGroup>
            </SideBarContent>
          </SideBar>
        </SideBarProvider>
      )}
    </StatesSection>
  );
};
