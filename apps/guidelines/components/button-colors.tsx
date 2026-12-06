"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { useState } from "react";

import { buttonColors, buttonLooks } from "./button-data";
import type { ButtonColor, ButtonLook } from "./button-data";
import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import { Section } from "./section";

// The text under a name keeps the room of its longest wording, so the block never changes
// its height when another button is chosen.
const note =
  "mt-3 min-h-[3lh] text-small text-muted-ink max-tablet:min-h-[2lh]";

// An ink that stays the same in every theme stands on its field, and so does its name.
const nameOn: Partial<Record<ButtonColor["key"], string>> = {
  "dark-ink": "text-dark-ink",
  "light-ink": "text-light-ink",
};

// Below the wide width a row is tight, so its buttons take the small size.
const tight = "max-wide:h-8 max-wide:gap-1.5 max-wide:px-3 max-wide:text-small";

type Choice = { color: ButtonColor["key"]; look: ButtonLook["key"] };

// Every color in every look, one row for each color. The buttons are real, so they answer the
// pointer and the keyboard. The one that is pointed at, or that the keyboard is on, is read
// out beside the rows.
export const ButtonColors = function ButtonColors() {
  const [choice, setChoice] = useState<Choice>({
    color: "electric-blue",
    look: "default",
  });
  const color =
    buttonColors.find((entry) => entry.key === choice.color) ?? buttonColors[0];
  const look =
    buttonLooks.find((entry) => entry.key === choice.look) ?? buttonLooks[0];

  if (color === undefined || look === undefined) {
    return null;
  }

  const codeForColor = `color="${color.key}"`;
  const codeForLook = `variant="${look.key}"`;

  return (
    <Section
      id="button"
      title="Button"
      text={`${inWords(buttonColors.length)} colors, each in ${inWords(buttonLooks.length).toLowerCase()} looks. Point at a button to read its color and its look.`}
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
        {buttonColors.map((entry) => {
          const nameId = `button-color-${entry.key}`;
          return (
            <li
              key={entry.key}
              className={`grid grow grid-cols-[88px_minmax(0,1fr)] items-center gap-x-4 gap-y-3 border-line px-frame-padding py-4 not-first:border-t max-narrow:grid-cols-1 max-narrow:py-5 ${entry.field ?? ""}`}>
              <p
                id={nameId}
                className={`text-small font-semi-bold ${nameOn[entry.key] ?? "text-ink"}`}>
                {entry.name}
              </p>
              {/* Each column is as wide as its button, and the room that is left stands between
                  the columns. The buttons of a column are the same in every row, so the
                  columns line up. */}
              <div
                role="group"
                aria-labelledby={nameId}
                className="grid grid-cols-[repeat(5,auto)] items-center justify-between gap-x-2 max-narrow:flex max-narrow:flex-wrap max-narrow:justify-start max-narrow:gap-2">
                {buttonLooks.map((option) => {
                  const choose = function choose() {
                    setChoice({ color: entry.key, look: option.key });
                  };
                  return (
                    <Button
                      key={option.key}
                      color={entry.key}
                      variant={option.key}
                      className={tight}
                      onPointerEnter={choose}
                      onFocus={choose}
                      onClick={choose}>
                      {option.name}
                    </Button>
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
