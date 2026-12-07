"use client";

import { Badge } from "@pcx-agency/design-system/components/badge";
import { useState } from "react";

import { badgeColors, badgeLooks } from "./badge-data";
import type { BadgeColor, BadgeLook } from "./badge-data";
import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import { Section } from "./section";

// The text under a name keeps the room of its longest wording, so the block never changes
// its height when another badge is chosen.
const note =
  "mt-3 min-h-[3lh] text-small text-muted-ink max-tablet:min-h-[2lh]";

// An ink that stays the same in every theme stands on its field, and so does its name.
const nameOn: Partial<Record<BadgeColor["key"], string>> = {
  "dark-ink": "text-dark-ink",
  "light-ink": "text-light-ink",
};

type Choice = { color: BadgeColor["key"]; look: BadgeLook["key"] };

// Every color in every look, one row for each color. The badges are real, so they answer the
// pointer and the keyboard. The one that is pointed at, or that the keyboard is on, is read
// out beside the rows. Each one is a button here, only to be reached by the keyboard.
export const BadgeColors = function BadgeColors() {
  const [choice, setChoice] = useState<Choice>({
    color: "electric-blue",
    look: "soft",
  });
  const color =
    badgeColors.find((entry) => entry.key === choice.color) ?? badgeColors[0];
  const look =
    badgeLooks.find((entry) => entry.key === choice.look) ?? badgeLooks[0];

  if (color === undefined || look === undefined) {
    return null;
  }

  const codeForColor = `color="${color.key}"`;
  const codeForLook = `variant="${look.key}"`;

  return (
    <Section
      id="badge"
      title="Badge"
      text={`${inWords(badgeColors.length)} colors, each in ${inWords(badgeLooks.length).toLowerCase()} looks. Point at a badge to read its color and its look.`}
      isFlush
      head={
        <div className="mt-7 grid gap-5" aria-live="polite">
          <div className="dash-top pt-6">
            <div className="grid justify-items-start gap-1">
              <h3 className="text-heading text-ink">{color.nameInFull}</h3>
              {/* The key gives each code its own button, so a copy result never moves to the next one. */}
              <CopyButton
                key={codeForColor}
                code={codeForColor}
                align="start"
              />
            </div>
            <p className={note}>{color.note}</p>
          </div>
          <div className="dash-top pt-6">
            <div className="grid justify-items-start gap-1">
              <h3 className="text-heading text-ink">{look.name}</h3>
              <CopyButton key={codeForLook} code={codeForLook} align="start" />
            </div>
            <p className={note}>{look.description}</p>
          </div>
        </div>
      }>
      <ul className="flex grow flex-col" aria-label="Colors">
        {badgeColors.map((entry) => {
          const nameId = `badge-color-${entry.key}`;
          return (
            <li
              key={entry.key}
              className={`grid grow grid-cols-[88px_minmax(0,1fr)] items-center gap-x-4 gap-y-3 border-line px-frame-padding py-5 not-first:border-t max-narrow:grid-cols-1 ${entry.field ?? ""}`}>
              <p
                id={nameId}
                className={`text-small font-semi-bold ${nameOn[entry.key] ?? "text-ink"}`}>
                {entry.name}
              </p>
              {/* Each column is as wide as its widest badge, and the room that is left stands
                  between the columns, so the columns line up. */}
              <div
                role="group"
                aria-labelledby={nameId}
                className="grid grid-cols-[repeat(3,auto)] items-center justify-between gap-x-2 max-narrow:flex max-narrow:flex-wrap max-narrow:justify-start max-narrow:gap-2">
                {badgeLooks.map((option) => {
                  const choose = function choose() {
                    setChoice({ color: entry.key, look: option.key });
                  };
                  return (
                    <Badge
                      key={option.key}
                      color={entry.key}
                      variant={option.key}
                      point
                      render={<button type="button" />}
                      onPointerEnter={choose}
                      onFocus={choose}
                      onClick={choose}>
                      {option.name}
                    </Badge>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
};
