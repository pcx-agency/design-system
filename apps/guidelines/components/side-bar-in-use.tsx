"use client";

import { Field } from "@pcx-agency/design-system/components/field";
import {
  SideBarContent,
  SideBarGroup,
  SideBarGroupLabel,
  SideBarItem,
  SideBarLink,
  SideBarList,
} from "@pcx-agency/design-system/components/side-bar";
import { Switch } from "@pcx-agency/design-system/components/switch";
import { useState } from "react";
import type { MouseEvent } from "react";

import { Readouts } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList } from "./screen";
import { Section } from "./section";
import { groupNames, inUseWords, settingsPages } from "./side-bar-data";
import { RowMark } from "./side-bar-navigation";
import { SideBarWindow } from "./side-bar-window";

// The two groups of the settings, in the order of the side bar.
const groups = [groupNames.account, groupNames.studio] as const;

// Whether each choice of every page is on, by the key of its page and of its row.
const startValues = Object.fromEntries(
  settingsPages.flatMap((page) =>
    page.rows.map((row) => [`${page.key}.${row.key}`, row.isOn]),
  ),
);

// The settings of the studio's tool: a side bar of its own, with the account of the person and
// the studio in two groups, and the page of the row chosen beside it, with a switch for each
// choice. A switch takes hold at once, so the page has nothing to save. The read-outs name the
// page opened last and the choice changed last.
export const SideBarInUse = function SideBarInUse() {
  const [current, setCurrent] = useState("notifications");
  const [values, setValues] = useState<Record<string, boolean>>(startValues);
  const [opened, setOpened] = useState<string>(readoutWords.none);
  const [changed, setChanged] = useState<string>(readoutWords.none);
  const page =
    settingsPages.find((each) => each.key === current) ?? settingsPages[0];
  if (page === undefined) {
    return null;
  }

  return (
    <Section
      id="in-use"
      title="In use"
      text="The settings of the studio's tool, with a side bar of their own: the account of the person, then the studio. Each choice takes hold at once."
      head={
        <Readouts
          className="mt-7"
          items={[
            { label: inUseWords.page, value: opened },
            { label: inUseWords.choice, value: changed },
          ]}
        />
      }>
      <SideBarWindow
        name="settings"
        box="h-112 w-full max-phone:h-auto"
        navigation={
          <SideBarContent>
            {groups.map((group) => (
              <SideBarGroup key={group}>
                <SideBarGroupLabel>{group}</SideBarGroupLabel>
                <SideBarList>
                  {settingsPages
                    .filter((each) => each.group === group)
                    .map((each) => (
                      <SideBarItem key={each.key}>
                        <SideBarLink
                          href={`#${each.key}`}
                          mark={<RowMark mark={each.mark} />}
                          isCurrent={each.key === current}
                          onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                            event.preventDefault();
                            setCurrent(each.key);
                            setOpened(each.name);
                          }}>
                          {each.name}
                        </SideBarLink>
                      </SideBarItem>
                    ))}
                </SideBarList>
              </SideBarGroup>
            ))}
          </SideBarContent>
        }
        place={groupNames.settings}
        page={page.title}>
        <ScreenHead title={page.title} text={page.line} isLive />
        <ScreenList>
          {page.rows.map((row) => {
            const key = `${page.key}.${row.key}`;
            return (
              <li key={key} className="py-4 last:pb-0">
                <Field
                  label={row.name}
                  description={row.detail}
                  layout="inline-end">
                  <Switch
                    checked={values[key] ?? false}
                    onCheckedChange={(isOn) => {
                      setValues({ ...values, [key]: isOn });
                      setChanged(row.name);
                    }}
                  />
                </Field>
              </li>
            );
          })}
        </ScreenList>
      </SideBarWindow>
    </Section>
  );
};
