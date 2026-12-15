"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { Label } from "@pcx.agency/design-system/components/label";
import { MultiLineInput } from "@pcx.agency/design-system/components/multi-line-input";
import { useId, useState } from "react";
import type { FormEvent } from "react";

import { editorName, nextEditorName, ownerName } from "./project-people";
import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList } from "./screen";
import { Section } from "./section";

type Note = { key: string; person: string; date: string; text: string };

// The notes the team left on the project before the example opens, oldest first.
const firstNotes: readonly Note[] = [
  {
    key: "pictures",
    person: editorName,
    date: "May 6",
    text: "The client wants a page for each project, with large pictures and a short story under each one.",
  },
  {
    key: "booking",
    person: nextEditorName,
    date: "May 10",
    text: "The booking form moves to the contact page, so a client reaches it in one step.",
  },
];

// The notes of the project in the sample tool. A person writes a note in the multi-line input,
// which starts at its least height and grows with the note, and the note joins the list above
// it. The form does not leave the page. The actions stand apart from the input, the one that
// clears it in the ghost look, so the row stays quiet.
export const MultiLineInputInUse = function MultiLineInputInUse() {
  const identity = useId();
  const [notes, setNotes] = useState<readonly Note[]>(firstNotes);
  const [text, setText] = useState("");
  const [last, setLast] = useState<string>(readoutWords.none);

  const add = function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const note = text.trim();
    if (note === "") return;
    setNotes([
      ...notes,
      {
        key: `note-${notes.length}`,
        person: ownerName,
        date: "Today",
        text: note,
      },
    ]);
    setText("");
    setLast(`${ownerName}, today`);
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="The notes a team leaves on a project. A person writes a note in the multi-line input, and it joins the list when it is added."
      head={
        <Readout label="Last note" className="mt-7">
          {last}
        </Readout>
      }>
      <ScreenHead
        title="Notes"
        text={`What the team decided on ${projectStory.name.value}, oldest first, so a new person can catch up.`}
      />
      <ScreenList>
        {notes.map((note) => (
          <li key={note.key} className="grid gap-1 py-4">
            <span className="flex items-baseline justify-between gap-6">
              <span className="text-body text-ink">{note.person}</span>
              <span className="shrink-0 text-small text-muted-ink">
                {note.date}
              </span>
            </span>
            <span className="text-small text-pretty whitespace-pre-wrap text-muted-ink">
              {note.text}
            </span>
          </li>
        ))}
      </ScreenList>
      <form
        className="grid gap-2 dash-top pt-6"
        onSubmit={add}
        onReset={() => setText("")}>
        <Label for={`${identity}-note`}>New note</Label>
        <MultiLineInput
          id={`${identity}-note`}
          name="note"
          required
          placeholder="What should the team know?"
          value={text}
          onChange={(event) => setText(event.currentTarget.value)}
        />
        <div className="mt-6 flex justify-end gap-3">
          <Button type="reset" variant="ghost" color="ink">
            Clear
          </Button>
          <Button type="submit">Add note</Button>
        </div>
      </form>
    </Section>
  );
};
