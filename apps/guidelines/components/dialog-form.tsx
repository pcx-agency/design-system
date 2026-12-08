"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@pcx-agency/design-system/components/dialog";
import { Input } from "@pcx-agency/design-system/components/input";
import { Label } from "@pcx-agency/design-system/components/label";
import { useState } from "react";
import type { FormEvent } from "react";

import {
  dialogName,
  pageListWords,
  pageWords,
  websitePages,
} from "./dialog-data";
import type { WebsitePage } from "./dialog-data";
import { inWords } from "./opening-facts";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead } from "./screen";
import { Section } from "./section";

// The pages of the website of the project, as a screen, with the button that adds a page at
// the end of its head. The dialog holds a short form of one field: the first focus is the
// field, Enter sends the form, and Cancel, Escape and the close button leave the list as it
// was. A new page joins the end of the list as a draft, and the last page added is read out
// beside the example.
export const DialogForm = function DialogForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [pages, setPages] = useState<readonly WebsitePage[]>(websitePages);
  const [added, setAdded] = useState<string>(readoutWords.none);

  const add = function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("name");
    const pageName = typeof value === "string" ? value.trim() : "";
    if (pageName === "") {
      return;
    }
    // A name that is on the list already adds nothing, so the read-out keeps what it said.
    if (pages.every((page) => page.name !== pageName)) {
      setPages([...pages, { name: pageName, edited: pageListWords.added }]);
      setAdded(pageName);
    }
    setIsOpen(false);
  };

  return (
    <Section
      id="form"
      title="Form"
      text="A dialog that holds a short form. The first field takes the focus, Enter sends the form, and leaving without saving changes nothing."
      head={
        <Readout label="Last page added" className="mt-7">
          {added}
        </Readout>
      }>
      <ScreenHead
        title={pageListWords.heading}
        text={`${dialogName} has ${inWords(pages.length).toLowerCase()} pages${pageListWords.line}`}
        isLive>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger render={<Button />}>{pageWords.title}</DialogTrigger>
          <DialogContent>
            <form className="grid gap-4" onSubmit={add}>
              <DialogHeader>
                <DialogTitle>{pageWords.title}</DialogTitle>
                <DialogDescription>{pageWords.description}</DialogDescription>
              </DialogHeader>
              <div className="grid gap-2">
                <Label for="new-page-name">{pageWords.label}</Label>
                <Input
                  id="new-page-name"
                  name="name"
                  autoComplete="off"
                  required
                  placeholder={pageWords.placeholder}
                />
              </div>
              <DialogFooter>
                <DialogClose render={<Button variant="ghost" color="ink" />}>
                  {pageWords.cancel}
                </DialogClose>
                <Button type="submit">{pageWords.save}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </ScreenHead>
      <ul className="dash-between dash-top" aria-live="polite">
        {pages.map((page) => (
          <li
            key={page.name}
            className="flex items-center justify-between gap-6 py-4">
            <p className="min-w-0 truncate text-body text-ink">{page.name}</p>
            <p className="shrink-0 text-small text-muted-ink">{page.edited}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
};
