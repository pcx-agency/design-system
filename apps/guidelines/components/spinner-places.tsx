"use client";

import {
  IconSearch,
  IconSuccess,
} from "@pcx.agency/design-system/components/icons";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@pcx.agency/design-system/components/input-group";
import { Label } from "@pcx.agency/design-system/components/label";
import { Spinner } from "@pcx.agency/design-system/components/spinner";
import { Switch } from "@pcx.agency/design-system/components/switch";
import { useEffect, useId, useRef, useState } from "react";
import type { ChangeEvent } from "react";

import { inWords } from "./opening-facts";
import { storyProjects } from "./project-story";
import { Row } from "./row";
import { RowWords, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";
import { spinnerPlaces, spinnerSettings } from "./spinner-data";

const { search, row } = spinnerPlaces;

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

// A search of the projects of the team. Each letter typed asks the sample tool again, and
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
      <p className="mt-3 text-reading text-muted-ink" aria-live="polite">
        {isLooking ? search.looking : count}
      </p>
      {/* Three rows of room stand under the field at all times, so the page never jumps. */}
      <ScreenList className="mt-5 h-44">
        {first.map((project) => (
          <ScreenRow key={project.name} align="baseline">
            <p className="text-body text-ink">{project.name}</p>
            <p className="text-small text-muted-ink">Due {project.due}</p>
          </ScreenRow>
        ))}
      </ScreenList>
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
    <ScreenList hasLineAbove={false} className="w-full">
      {spinnerSettings.map((setting) => {
        const id = `${identity}-${setting.key}`;
        const state = states[setting.key];
        return (
          <ScreenRow key={setting.key}>
            <RowWords
              isSentence
              name={<Label for={id}>{setting.name}</Label>}
              detail={<span id={`${id}-line`}>{setting.line}</span>}
            />
            {/* Beside the switch, with its room kept, so the row never grows while it saves. */}
            <span className="flex shrink-0 items-center gap-4">
              <span
                role="status"
                className={`flex w-24 items-center justify-end gap-2 text-small font-semi-bold ${state === "saved" ? "text-success-ink" : "text-ink"}`}>
                {state === "saving" ? <Spinner label="" /> : null}
                {state === "saved" ? <IconSuccess className="size-4" /> : null}
                {state === "saving" ? row.saving : null}
                {state === "saved" ? row.saved : null}
              </span>
              <Switch
                id={id}
                defaultChecked={setting.isOn}
                aria-describedby={`${id}-line`}
                onCheckedChange={() => save(setting.key)}
              />
            </span>
          </ScreenRow>
        );
      })}
    </ScreenList>
  );
};

// Places of the sample tool that wait, each built from the parts of the design system: a search
// that looks and a row that saves. A list that loads for the first time takes the Skeleton.
// Each is one row: its example on top, then its name, its sentence and its code.
export const SpinnerPlaces = function SpinnerPlaces() {
  return (
    <Section
      id="places"
      title="Places"
      text="Places of the sample tool that wait for an answer. The spinner stands where the answer will appear, and words say what is coming. A list that loads for the first time takes the Skeleton.">
      <ul className="dash-between">
        <Row
          width="full"
          name={search.name}
          description={search.description}
          code={search.code}>
          <LookingSearch />
        </Row>
        <Row
          width="full"
          name={row.name}
          description={row.description}
          code={row.code}>
          <SavingRow />
        </Row>
      </ul>
    </Section>
  );
};
