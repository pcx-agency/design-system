"use client";

import { Toggle } from "@pcx-agency/design-system/components/toggle";
import { useState } from "react";

import type { ButtonColor } from "./button-data";
import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import { Section } from "./section";
import { toggleColors, toggleLooks } from "./toggle-data";
import type { ToggleLook } from "./toggle-data";

const note =
  "mt-3 min-h-[3lh] text-small text-muted-ink max-tablet:min-h-[2lh]";

// An ink that stays the same in every theme stands on its field, and so does its name.
const nameOn: Partial<Record<ButtonColor["key"], string>> = {
  "dark-ink": "text-dark-ink",
  "light-ink": "text-light-ink",
};

// Below the wide width a row is tight, so its toggles take the small size.
const tight = "max-wide:h-8 max-wide:gap-1.5 max-wide:px-3 max-wide:text-small";

type Choice = {
  color: ButtonColor["key"];
  look: ToggleLook["key"];
  isPressed: boolean;
};

const stateKey = function stateKey(
  color: string,
  look: string,
  isPressed: boolean,
) {
  return `${color}-${look}-${isPressed ? "on" : "off"}`;
};

// Every color in every look, not pressed and pressed, one row for each color. The toggles
// are real: each one turns on and off. The one that is pointed at, or that the keyboard is
// on, is read out beside the rows.
export const ToggleLooks = function ToggleLooks() {
  const [choice, setChoice] = useState<Choice>({
    color: "electric-blue",
    look: "ghost",
    isPressed: true,
  });
  // A toggle starts pressed in its second column, so the pressed look shows at once.
  const [pressed, setPressed] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      toggleColors.flatMap((entry) =>
        toggleLooks.map((look) => [stateKey(entry.key, look.key, true), true]),
      ),
    ),
  );
  const color =
    toggleColors.find((entry) => entry.key === choice.color) ?? toggleColors[0];
  const look =
    toggleLooks.find((entry) => entry.key === choice.look) ?? toggleLooks[0];

  if (color === undefined || look === undefined) {
    return null;
  }

  const codeForColor = `color="${color.key}"`;
  const codeForLook = `variant="${look.key}"`;

  return (
    <Section
      id="toggle"
      title="Toggle"
      text={`${inWords(toggleColors.length)} colors, each in ${inWords(toggleLooks.length).toLowerCase()} looks, pressed and not. Point at a toggle to read its color and its look. Press one to turn it on or off.`}
      isFlush
      head={
        <div className="mt-7 grid gap-5" aria-live="polite">
          <div className="dash-top pt-6">
            <div className="grid justify-items-start gap-1">
              <h3 className="text-heading text-ink">{color.nameInFull}</h3>
              <CopyButton
                key={codeForColor}
                code={codeForColor}
                align="start"
              />
            </div>
            <p className={note}>
              {color.key === "ink"
                ? "Pressed, a field of the ink with letters in the ground. This is the pressed look of the theme switch."
                : color.note}
            </p>
          </div>
          <div className="dash-top pt-6">
            <div className="grid justify-items-start gap-1">
              <h3 className="text-heading text-ink">
                {look.name}
                {", "}
                {choice.isPressed ? "pressed" : "not pressed"}
              </h3>
              <CopyButton key={codeForLook} code={codeForLook} align="start" />
            </div>
            <p className={note}>{look.description}</p>
          </div>
        </div>
      }>
      <ul className="flex grow flex-col" aria-label="Colors">
        {toggleColors.map((entry) => {
          const nameId = `toggle-color-${entry.key}`;
          return (
            <li
              key={entry.key}
              className={`grid grow grid-cols-[88px_minmax(0,1fr)] items-center gap-x-4 gap-y-3 border-line px-frame-padding py-4 not-first:border-t max-narrow:grid-cols-1 max-narrow:py-5 ${entry.field ?? ""}`}>
              <p
                id={nameId}
                className={`text-small font-semi-bold ${nameOn[entry.key] ?? "text-ink"}`}>
                {entry.name}
              </p>
              <div
                role="group"
                aria-labelledby={nameId}
                className="grid grid-cols-[repeat(4,auto)] items-center justify-between gap-x-2 max-narrow:flex max-narrow:flex-wrap max-narrow:justify-start max-narrow:gap-2">
                {toggleLooks.flatMap((option) =>
                  [false, true].map((isPressed) => {
                    const key = stateKey(entry.key, option.key, isPressed);
                    const choose = function choose() {
                      setChoice({
                        color: entry.key,
                        look: option.key,
                        isPressed: pressed[key] ?? false,
                      });
                    };
                    const change = function change(next: boolean) {
                      setPressed({ ...pressed, [key]: next });
                      setChoice({
                        color: entry.key,
                        look: option.key,
                        isPressed: next,
                      });
                    };
                    return (
                      <Toggle
                        key={key}
                        color={entry.key}
                        variant={option.key}
                        className={tight}
                        pressed={pressed[key] ?? false}
                        onPressedChange={change}
                        onPointerEnter={choose}
                        onFocus={choose}>
                        {option.name}
                      </Toggle>
                    );
                  }),
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
};
