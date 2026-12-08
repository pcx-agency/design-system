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
import { useState } from "react";
import type { FormEvent } from "react";

import { dialogName, inviteWords, team, teamRoles } from "./dialog-data";
import type { TeamMember } from "./dialog-data";
import { inWords } from "./opening-facts";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead } from "./screen";
import { Section } from "./section";

// The team of the project, with a button that invites one more person: the dialog asks for an
// email and a role, and the invite joins the list under the address that was typed. No person
// of the team shows an address. The last invite is read out beside the example.
export const DialogInUse = function DialogInUse() {
  const [isOpen, setIsOpen] = useState(false);
  const [members, setMembers] = useState<readonly TeamMember[]>(team);
  const [invited, setInvited] = useState<string>(readoutWords.none);

  const send = function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = data.get("email");
    const role = data.get("role");
    if (typeof email === "string" && email.trim() !== "") {
      const address = email.trim();
      const isNew = members.every((member) => member.name !== address);
      setMembers(
        isNew
          ? [
              ...members,
              {
                name: address,
                role: `${typeof role === "string" ? role : teamRoles[0]}, invited`,
              },
            ]
          : members,
      );
      setInvited(address);
    }
    setIsOpen(false);
  };

  const count = inWords(members.length);

  return (
    <Section
      id="in-use"
      title="In use"
      text="The team of a project, with one button that invites a person. The dialog asks only for what the invite needs: an email and a role."
      head={
        <Readout label="Last invite" className="mt-7">
          {invited}
        </Readout>
      }>
      <ScreenHead
        title={inviteWords.heading}
        text={`${count.charAt(0).toUpperCase()}${count.slice(1)} people work on ${dialogName}. ${inviteWords.line}`}
        isLive>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger render={<Button variant="outline" color="ink" />}>
            {inviteWords.trigger}
          </DialogTrigger>
          <DialogContent>
            <form className="grid gap-4" onSubmit={send}>
              <DialogHeader>
                <DialogTitle>{inviteWords.title}</DialogTitle>
                <DialogDescription>{inviteWords.description}</DialogDescription>
              </DialogHeader>
              <div className="grid gap-2">
                <Label for="invite-email">{inviteWords.email}</Label>
                <Input
                  id="invite-email"
                  name="email"
                  type="email"
                  autoComplete="off"
                  required
                  placeholder={inviteWords.placeholder}
                />
              </div>
              <div className="grid gap-2">
                <Label for="invite-role">{inviteWords.role}</Label>
                <NativeSelect
                  id="invite-role"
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
                <DialogClose render={<Button variant="ghost" color="ink" />}>
                  {inviteWords.cancel}
                </DialogClose>
                <Button type="submit">{inviteWords.send}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </ScreenHead>
      <ul className="dash-between dash-top">
        {members.map((member) => (
          <li
            key={member.name}
            className="flex items-baseline justify-between gap-6 py-4">
            <p className="min-w-0 truncate text-body text-ink">{member.name}</p>
            <p className="shrink-0 text-small text-muted-ink">{member.role}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
};
