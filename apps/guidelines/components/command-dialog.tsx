"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import {
  Command,
  DialogForCommand,
  EmptyForCommand,
  InputForCommand,
  ListForCommand,
} from "@pcx.agency/design-system/components/command";
import { IconSearch } from "@pcx.agency/design-system/components/icons";
import { useEffect, useMemo, useState } from "react";

import {
  actionsFrom,
  dialogActions,
  dialogWords,
  wordsInSearch,
} from "./command-data";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Section } from "./section";

// The command in its dialog, which the button opens, and Control or Command with K from
// anywhere on the page. The part binds no key: this example binds that one itself, on the
// window, once the page runs in the browser, and lets it go when the section leaves the page.
// The action run last is read out under it.
export const InDialogForCommand = function InDialogForCommand() {
  const [isOpen, setIsOpen] = useState(false);
  const [last, setLast] = useState<string>(readoutWords.none);
  const actions = useMemo(() => actionsFrom(dialogActions, setLast), []);

  useEffect(() => {
    const openOnKeys = function openOnKeys(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        // A key that is held down repeats, and a repeat must not open and close the dialog.
        if (!event.repeat) {
          setIsOpen((wasOpen) => !wasOpen);
        }
      }
    };
    window.addEventListener("keydown", openOnKeys);
    return () => window.removeEventListener("keydown", openOnKeys);
  }, []);

  return (
    <Section
      id="in-a-dialog"
      title="In a dialog"
      text="The command sits in a dialog that a button or a key opens. It starts fresh each time, and it closes once an action runs."
      isCentered>
      <div className="flex w-full max-w-96 flex-col items-center gap-4 text-center">
        <Button
          onClick={() => setIsOpen(true)}
          aria-keyshortcuts={dialogWords.keysNamed}>
          <IconSearch data-icon="inline-start" />
          {dialogWords.button}
        </Button>
        <p className="max-w-measure-short text-body text-pretty text-muted-ink">
          {dialogWords.line}
        </p>
        <Readout label={dialogWords.readout} className="mt-4 w-full text-start">
          {last}
        </Readout>
      </div>
      <DialogForCommand
        open={isOpen}
        onOpenChange={setIsOpen}
        title={dialogWords.title}
        description={dialogWords.description}>
        <Command items={actions}>
          <InputForCommand
            label={wordsInSearch.label}
            placeholder={wordsInSearch.placeholder}
          />
          <ListForCommand label={wordsInSearch.list} />
          <EmptyForCommand>{wordsInSearch.empty}</EmptyForCommand>
        </Command>
      </DialogForCommand>
    </Section>
  );
};
