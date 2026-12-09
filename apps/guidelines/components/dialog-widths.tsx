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
import {
  NativeSelect,
  NativeSelectOption,
} from "@pcx-agency/design-system/components/native-select";
import { Fragment, useState } from "react";
import type { FormEvent, ReactNode } from "react";

import {
  contactWords,
  dialogWidths,
  inviteWords,
  reviewRows,
  reviewWords,
  teamRoles,
} from "./dialog-data";
import type { RowForWidth } from "./dialog-data";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Row } from "./row";
import { Section } from "./section";

type PropsForDialogForWidth = {
  entry: RowForWidth;
  onOpened: (name: string) => void;
  // The head of the dialog, its fields and its actions: the content that suits the width.
  children: ReactNode;
};

// One dialog at one width, with the button that opens it in the column of the row. A form
// inside it closes it when it is sent, so a person can try the way out as well as the way in.
const DialogForWidth = function DialogForWidth({
  entry,
  onOpened,
  children,
}: PropsForDialogForWidth) {
  const [isOpen, setIsOpen] = useState(false);

  const send = function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsOpen(false);
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(next) => {
        setIsOpen(next);
        if (next) {
          onOpened(entry.name);
        }
      }}>
      <DialogTrigger
        render={<Button variant="outline" color="ink" className="w-full" />}>
        {entry.trigger}
      </DialogTrigger>
      <DialogContent width={entry.key}>
        <form className="grid gap-4" onSubmit={send}>
          {children}
        </form>
      </DialogContent>
    </Dialog>
  );
};

// The three columns of the review: a page, the person who changed it last and the day. On a
// phone the person stands under the page, so the names keep their room, and the day stays at
// the end. Every row takes the same columns, so the edges line up down the list.
const reviewColumns =
  "grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 narrow:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_6rem]";

// The same dialog written three times at its own width, each with content that suits it: one
// field, a short form, and a list in three columns. The width opened last is read out beside
// the list.
export const DialogWidths = function DialogWidths() {
  const [opened, setOpened] = useState<string>(readoutWords.none);

  return (
    <Section
      id="widths"
      title="Widths"
      text="A dialog has three widths, picked by what it holds. Open each one, then close it with Escape, a press on the scrim or a button in it."
      head={
        <Readout label={readoutWords.width} className="mt-7">
          {opened}
        </Readout>
      }>
      <ul className="dash-between">
        {dialogWidths.map((entry) => (
          <Row
            key={entry.key}
            width="large"
            name={entry.name}
            description={entry.description}
            value={entry.measure}
            code={entry.code}>
            <DialogForWidth entry={entry} onOpened={setOpened}>
              {entry.key === "small" ? (
                <Fragment>
                  <DialogHeader>
                    <DialogTitle>{contactWords.title}</DialogTitle>
                    <DialogDescription>
                      {contactWords.description}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-2">
                    <Label for="width-small-email">{contactWords.label}</Label>
                    <Input
                      id="width-small-email"
                      name="email"
                      type="email"
                      autoComplete="off"
                      defaultValue={contactWords.value}
                    />
                  </div>
                  <DialogFooter>
                    <DialogClose
                      render={<Button variant="ghost" color="ink" />}>
                      {contactWords.cancel}
                    </DialogClose>
                    <Button type="submit">{contactWords.save}</Button>
                  </DialogFooter>
                </Fragment>
              ) : null}
              {entry.key === "default" ? (
                <Fragment>
                  <DialogHeader>
                    <DialogTitle>{inviteWords.title}</DialogTitle>
                    <DialogDescription>
                      {inviteWords.description}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-2">
                    <Label for="width-default-email">{inviteWords.email}</Label>
                    <Input
                      id="width-default-email"
                      name="email"
                      type="email"
                      autoComplete="off"
                      placeholder={inviteWords.placeholder}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label for="width-default-role">{inviteWords.role}</Label>
                    <NativeSelect
                      id="width-default-role"
                      name="role"
                      defaultValue={teamRoles[0]}>
                      {teamRoles.map((role) => (
                        <NativeSelectOption key={role} value={role}>
                          {role}
                        </NativeSelectOption>
                      ))}
                    </NativeSelect>
                  </div>
                  <DialogFooter>
                    <DialogClose
                      render={<Button variant="ghost" color="ink" />}>
                      {inviteWords.cancel}
                    </DialogClose>
                    <Button type="submit">{inviteWords.send}</Button>
                  </DialogFooter>
                </Fragment>
              ) : null}
              {entry.key === "large" ? (
                <Fragment>
                  <DialogHeader>
                    <DialogTitle>{reviewWords.title}</DialogTitle>
                    <DialogDescription>
                      {reviewWords.description}
                    </DialogDescription>
                  </DialogHeader>
                  <div>
                    <div className={`${reviewColumns} pb-3`}>
                      <p className="label">{reviewWords.columns.page}</p>
                      <p className="label max-narrow:hidden">
                        {reviewWords.columns.person}
                      </p>
                      <p className="text-end label">
                        {reviewWords.columns.day}
                      </p>
                    </div>
                    <ul className="dash-between dash-top-bottom">
                      {reviewRows.map((row) => (
                        <li
                          key={row.page}
                          className={`${reviewColumns} items-center py-3`}>
                          <p className="min-w-0 truncate text-body text-ink max-narrow:col-start-1 max-narrow:row-start-1">
                            {row.page}
                          </p>
                          <p className="min-w-0 truncate text-body text-muted-ink max-narrow:col-start-1 max-narrow:row-start-2 max-narrow:text-small">
                            {row.person}
                          </p>
                          <p className="text-end text-small text-muted-ink max-narrow:col-start-2 max-narrow:row-span-2 max-narrow:row-start-1">
                            {row.day}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <DialogFooter>
                    <DialogClose
                      render={<Button variant="ghost" color="ink" />}>
                      {reviewWords.cancel}
                    </DialogClose>
                    <Button type="submit">{reviewWords.start}</Button>
                  </DialogFooter>
                </Fragment>
              ) : null}
            </DialogForWidth>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
