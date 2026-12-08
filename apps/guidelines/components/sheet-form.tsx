"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { Input } from "@pcx-agency/design-system/components/input";
import { Label } from "@pcx-agency/design-system/components/label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@pcx-agency/design-system/components/sheet";
import { useState } from "react";

import { projectStory } from "./project-story";
import { Facts, ScreenHead } from "./screen";
import { Section } from "./section";
import { sheetFormWords as words } from "./sheet-data";

// The facts of the project, as a screen, with the button that edits them at the end of its
// head. The sheet holds a short form: the name of the project and its contact email. The focus
// moves to the first field when it opens. Save changes sends the form and closes the sheet;
// Cancel closes it and keeps both. The screen shows the two values as they are saved, so it is
// the read-out of the example.
export const SheetForm = function SheetForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState<string>(projectStory.name.value);
  const [contact, setContact] = useState<string>(projectStory.contact.value);

  return (
    <Section
      id="form"
      title="Form"
      text="A sheet that holds a short form beside the page. The first field takes the focus when the sheet opens. The main action stands last, and Cancel before it.">
      <ScreenHead title={words.heading} text={words.line}>
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger render={<Button />}>{words.trigger}</SheetTrigger>
          <SheetContent>
            <form
              className="flex grow flex-col gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                const value = data.get("name");
                if (typeof value === "string" && value.trim() !== "") {
                  setName(value.trim());
                }
                const email = data.get("contact");
                if (typeof email === "string" && email.trim() !== "") {
                  setContact(email.trim());
                }
                setIsOpen(false);
              }}>
              <SheetHeader>
                <SheetTitle>{words.title}</SheetTitle>
                <SheetDescription>{words.description}</SheetDescription>
              </SheetHeader>
              <div className="grid gap-2">
                <Label for="sheet-form-name">{projectStory.name.label}</Label>
                <Input
                  id="sheet-form-name"
                  name="name"
                  autoComplete="off"
                  defaultValue={name}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label for="sheet-form-contact">
                  {projectStory.contact.label}
                </Label>
                <Input
                  id="sheet-form-contact"
                  name="contact"
                  type="email"
                  autoComplete="off"
                  defaultValue={contact}
                  required
                />
              </div>
              <SheetFooter>
                <SheetClose render={<Button variant="ghost" color="ink" />}>
                  {words.cancel}
                </SheetClose>
                <Button type="submit">{words.save}</Button>
              </SheetFooter>
            </form>
          </SheetContent>
        </Sheet>
      </ScreenHead>
      <div aria-live="polite">
        <Facts
          hasLineAbove
          items={[
            { term: projectStory.name.label, value: name },
            { term: projectStory.contact.label, value: contact },
          ]}
        />
      </div>
    </Section>
  );
};
