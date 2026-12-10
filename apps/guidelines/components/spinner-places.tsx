"use client";

import {
  IconSearch,
  IconSuccess,
} from "@pcx-agency/design-system/components/icons";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@pcx-agency/design-system/components/input-group";
import { Label } from "@pcx-agency/design-system/components/label";
import { Spinner } from "@pcx-agency/design-system/components/spinner";
import { Switch } from "@pcx-agency/design-system/components/switch";
import { useEffect, useId, useRef, useState } from "react";
import type { ChangeEvent } from "react";

import { inWords } from "./opening-facts";
import { storyProjects } from "./project-story";
import { ScreenHead } from "./screen";
import { Section } from "./section";
import { SpinnerCase } from "./spinner-case";
import { spinnerPlaces, spinnerSettings } from "./spinner-data";

const { list, search, row } = spinnerPlaces;

// The room a list of projects takes: the spinner stands in its middle, with its sentence under
// it, until the rows arrive. The room is only as tall as the spinner and its sentence need. It
// is a picture of that moment.
const LoadingList = function LoadingList() {
  return (
    <div className="w-full">
      <ScreenHead title={list.title} text={list.line} />
      <div className="flex h-36 flex-col items-center justify-center gap-4 dash-top pt-6">
        <Spinner label="" className="size-6 text-ink" />
        <p className="text-center text-body text-balance text-muted-ink">
          {list.words}
        </p>
      </div>
    </div>
  );
};

const projects = Object.values(storyProjects);

// The projects whose name holds what was typed, the one due first at the top.
const matchesOf = function matchesOf(query: string) {
  const words = query.trim().toLowerCase();
  return projects.filter((project) =>
    project.name.toLowerCase().includes(words),
  );
};

// The rows of the answer that stand under the field: the three due first.
const rowsShown = 3;

// What the line under the field says once the answer arrives.
const countOf = function countOf(total: number) {
  if (total === 0) {
    return search.none;
  }
  if (total === 1) {
    return "One project matches this name, and it stands below.";
  }
  const words = `${inWords(total)} projects match`;
  return total > rowsShown
    ? `${words}, and the ${inWords(rowsShown).toLowerCase()} due first stand below.`
    : `${words}, the one due first at the top.`;
};

// A search of the projects of the studio. Each letter typed asks the sample tool again, and
// while it looks the spinner stands at the end of the field and the line under it says so.
// Then the rows and the count change at once, and a screen reader hears the count. It opens
// with a name typed and the tool still looking, so the spinner is seen at the end of the field
// at once, with the rows of the answer before. The next letter typed asks again.
const LookingSearch = function LookingSearch() {
  const id = `${useId()}-search`;
  const [query, setQuery] = useState<string>(search.typed);
  const [shown, setShown] = useState(() => matchesOf(""));
  const [isLooking, setIsLooking] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // A search still under way when the page goes is dropped with it.
  useEffect(() => () => clearTimeout(timer.current), []);

  const look = function look(event: ChangeEvent<HTMLInputElement>) {
    const { value } = event.target;
    setQuery(value);
    setIsLooking(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setShown(matchesOf(value));
      setIsLooking(false);
    }, search.wait);
  };

  const first = shown.slice(0, rowsShown);
  const count = countOf(shown.length);

  return (
    <div className="w-full">
      <Label for={id}>{search.label}</Label>
      <InputGroup className="mt-2">
        <InputGroupAddon>
          <IconSearch />
        </InputGroupAddon>
        <InputGroupInput
          id={id}
          type="search"
          autoComplete="off"
          placeholder={search.placeholder}
          value={query}
          onChange={look}
        />
        {isLooking ? (
          <InputGroupAddon align="inline-end" className="text-ink">
            <Spinner label="" />
          </InputGroupAddon>
        ) : null}
      </InputGroup>
      <p className="mt-3 text-small text-muted-ink" aria-live="polite">
        {isLooking ? search.looking : count}
      </p>
      {/* Three rows of room stand under the field at all times, so the page never jumps. */}
      <ul className="mt-5 h-42 dash-between dash-top">
        {first.map((project) => (
          <li
            key={project.name}
            className="flex items-baseline justify-between gap-6 py-3">
            <p className="text-body font-semi-bold text-ink">{project.name}</p>
            <p className="text-small text-muted-ink">Due {project.due}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

type SettingKey = (typeof spinnerSettings)[number]["key"];
type SaveState = "rest" | "saving" | "saved";

// Two settings of the project, each saved the moment its switch changes. While a row saves, the
// spinner and the word "Saving" stand before its switch, then the word "Saved" with the mark of
// a success. The switch keeps the focus, and a screen reader hears the word of the row.
const SavingRow = function SavingRow() {
  const identity = useId();
  const [states, setStates] = useState<Record<SettingKey, SaveState>>({
    update: "rest",
    comments: "rest",
  });
  const timers = useRef<
    Partial<Record<SettingKey, ReturnType<typeof setTimeout>>>
  >({});

  // A save still under way when the page goes is dropped with it.
  useEffect(() => {
    const running = timers.current;
    return () => {
      for (const timer of Object.values(running)) {
        clearTimeout(timer);
      }
    };
  }, []);

  const save = function save(key: SettingKey) {
    setStates((current) => ({ ...current, [key]: "saving" }));
    clearTimeout(timers.current[key]);
    timers.current[key] = setTimeout(() => {
      setStates((current) => ({ ...current, [key]: "saved" }));
    }, row.wait);
  };

  return (
    <ul className="w-full dash-between">
      {spinnerSettings.map((setting) => {
        const id = `${identity}-${setting.key}`;
        const state = states[setting.key];
        return (
          <li
            key={setting.key}
            className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-6 py-4 first:pt-0 last:pb-0 max-narrow:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <Label for={id}>{setting.name}</Label>
              <p
                id={`${id}-line`}
                className="mt-0.5 text-small text-pretty text-muted-ink">
                {setting.line}
              </p>
            </div>
            {/* At the end of the row beside the switch, and under the words where the row is
                narrow. Its room is kept there, so the row never grows while it saves. */}
            <p
              role="status"
              className={`flex w-24 items-center justify-end gap-2 text-small font-semi-bold max-narrow:col-start-1 max-narrow:row-start-2 max-narrow:mt-2 max-narrow:h-5 max-narrow:justify-start ${state === "saved" ? "text-success-ink" : "text-ink"}`}>
              {state === "saving" ? <Spinner label="" /> : null}
              {state === "saved" ? <IconSuccess className="size-4" /> : null}
              {state === "saving" ? row.saving : null}
              {state === "saved" ? row.saved : null}
            </p>
            <Switch
              id={id}
              defaultChecked={setting.isOn}
              aria-describedby={`${id}-line`}
              onCheckedChange={() => save(setting.key)}
              className="max-narrow:col-start-2 max-narrow:row-start-1"
            />
          </li>
        );
      })}
    </ul>
  );
};

// Places of the sample tool that wait, each built from the parts of the design system: a list
// that loads, a search that looks and a row that saves. Each is one case: its name, its code
// and its sentence, then the place on a stage of its own under them.
export const SpinnerPlaces = function SpinnerPlaces() {
  return (
    <Section
      id="places"
      title="Places"
      text="Places of the sample tool that wait for an answer. The spinner stands where the answer will appear, and words say what is coming.">
      <ul className="dash-between">
        <SpinnerCase
          name={list.name}
          description={list.description}
          code={list.code}
          isPicture>
          <LoadingList />
        </SpinnerCase>
        <SpinnerCase
          name={search.name}
          description={search.description}
          code={search.code}>
          <LookingSearch />
        </SpinnerCase>
        <SpinnerCase
          width="large"
          name={row.name}
          description={row.description}
          code={row.code}>
          <SavingRow />
        </SpinnerCase>
      </ul>
    </Section>
  );
};
