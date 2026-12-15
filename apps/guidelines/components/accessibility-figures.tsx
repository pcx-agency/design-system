import { color } from "@pcx.agency/design-system/color";
import { Button } from "@pcx.agency/design-system/components/button";
import { Check } from "@pcx.agency/design-system/components/check";
import { Field } from "@pcx.agency/design-system/components/field";
import {
  IconGlobe,
  IconSearch,
} from "@pcx.agency/design-system/components/icons";
import { Input } from "@pcx.agency/design-system/components/input";
import { Switch } from "@pcx.agency/design-system/components/switch";
import { Toggle } from "@pcx.agency/design-system/components/toggle";
import { layout } from "@pcx.agency/design-system/layout";
import { buttonMeasures } from "@pcx.agency/design-system/measures/button";

import { ContrastTile } from "./contrast-tile";
import { focusHeld } from "./focus-held";
import { inWords } from "./opening-facts";

const motion = layout.durations.motion.milliseconds;
const [groupOnBrand] = color.pairs.groups;

// A ratio as the words a page writes it in: the whole number under it, as no decimal stands in
// digits on these pages.
const ratioInWords = function ratioInWords(ratio: number) {
  return `Over ${inWords(Math.floor(ratio)).toLowerCase()} to one`;
};

// The pairs on the brand colors, two to a row, and one to a row on a narrow window. Each is a
// field of its ground with large letters of its words and the level it reaches at its corner.
// Under it stand its name and its ratio, both from the measures of the package.
export const ContrastFigure = function ContrastFigure() {
  return (
    <ul className="grid grid-cols-2 gap-x-10 gap-y-14 max-narrow:grid-cols-1 max-narrow:gap-y-12">
      {(groupOnBrand?.pairs ?? []).map((pair) => (
        <li key={`${pair.text.token} ${pair.ground.token}`}>
          <ContrastTile pair={pair} />
          <p className="mt-6 text-sub-heading text-balance text-ink">
            {pair.text.name} on {pair.ground.name}
          </p>
          <dl className="mt-4 dash-top pt-4">
            <dt className="label">Ratio</dt>
            <dd className="mt-1.5 text-heading text-ink">
              {ratioInWords(pair.ratio)}
            </dd>
          </dl>
        </li>
      ))}
    </ul>
  );
};

// What a figure shows larger than life, so a line of one or two pixels can be seen. On a
// phone the stage is narrow, so the part keeps its own size.
const enlarged = "[zoom:1.5] max-phone:[zoom:1]";

// The outline on a field and on a button, held on as the keyboard draws it.
export const FocusFigure = function FocusFigure() {
  return (
    <div className="grid justify-items-start gap-8">
      <div
        className={`grid w-full max-w-md grid-cols-[minmax(0,2fr)_auto] items-end gap-x-5 gap-y-6 max-narrow:grid-cols-1 ${enlarged}`}>
        <Field label="Store address">
          <Input
            className={focusHeld}
            defaultValue="your-store.example"
            readOnly
          />
        </Field>
        <Button className={focusHeld}>Request a review</Button>
      </div>
    </div>
  );
};

// A small button and the target a touch screen gives it, drawn on its edge, with the height
// a person sees and the height a finger presses.
export const FigureForTouch = function FigureForTouch() {
  const { heights, touch } = buttonMeasures;
  const facts = [
    { term: "Seen", detail: `${String(heights.small)} pixels` },
    { term: "Pressed", detail: `${String(touch)} pixels` },
  ];
  return (
    <div className="grid justify-items-start gap-10 pl-4">
      <div className="relative flex [zoom:2] items-center max-phone:[zoom:1.5]">
        <i
          className="pointer-events-none absolute -inset-x-2 top-1/2 h-11 -translate-y-1/2 rounded-control border border-dashed border-frame-ink"
          aria-hidden="true"
        />
        <Button size="small" variant="outline">
          <IconSearch data-icon="inline-start" />
          Search
        </Button>
      </div>
      <dl className="flex gap-x-12">
        {facts.map((fact) => (
          <div key={fact.term}>
            <dt className="label">{fact.term}</dt>
            <dd className="mt-1 text-heading text-ink tabular-nums">
              {fact.detail}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

// A switch before and after it is turned on, with the time between: one duration, and none
// for a person who asked for less motion.
export const MotionFigure = function MotionFigure() {
  const rows = [
    { name: "Motion", time: `${String(motion)} milliseconds` },
    { name: "Reduced motion", time: "At once" },
  ];
  return (
    <ul className={`grid max-w-md gap-8 ${enlarged}`}>
      {rows.map((row) => (
        <li
          key={row.name}
          className="grid grid-cols-[minmax(0,10rem)_auto_minmax(0,2fr)_auto] items-center gap-x-5 max-phone:grid-cols-[auto_minmax(0,2fr)_auto]">
          <span className="text-body font-semi-bold text-ink max-phone:col-span-full max-phone:mb-3">
            {row.name}
          </span>
          <Switch aria-label={`${row.name}, off`} />
          <span className="flex items-center gap-3">
            <i className="h-px flex-1 dash-top" aria-hidden="true" />
            <span className="label whitespace-nowrap text-frame-ink">
              {row.time}
            </span>
            <i className="h-px flex-1 dash-top" aria-hidden="true" />
          </span>
          <Switch aria-label={`${row.name}, on`} defaultChecked />
        </li>
      ))}
    </ul>
  );
};

// The states the parts draw by a fill, each of which takes a color of the system when the
// browser forces its colors.
export const FigureForSystemColors = function FigureForSystemColors() {
  return (
    <ul
      className={`flex flex-wrap items-center justify-start gap-x-10 gap-y-6 ${enlarged}`}>
      <li className="flex items-center gap-3 text-body text-ink">
        <Check aria-label="Checked" defaultChecked />
        Checked
      </li>
      <li className="flex items-center gap-3 text-body text-ink">
        <Switch aria-label="On" defaultChecked />
        On
      </li>
      <li>
        <Toggle aria-label="Pressed" defaultPressed>
          <IconGlobe />
          Pressed
        </Toggle>
      </li>
    </ul>
  );
};
