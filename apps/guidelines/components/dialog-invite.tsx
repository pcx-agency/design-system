import { Button } from "@pcx-agency/design-system/components/button";
import {
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@pcx-agency/design-system/components/dialog";
import { Input } from "@pcx-agency/design-system/components/input";
import { Label } from "@pcx-agency/design-system/components/label";
import {
  NativeSelect,
  NativeSelectOption,
} from "@pcx-agency/design-system/components/native-select";
import { Fragment } from "react";

import { inviteWords, teamRoles } from "./dialog-data";

type PropsForInviteContent = {
  // The start of the IDs of the fields, so each dialog on the page names its own.
  prefixForIds: string;
  // True where the dialog sends the invite, so it asks for the email before it does.
  isRequired?: boolean;
};

// What the dialog that invites a person holds, in the dialog of the default width and in the
// dialog in use: its head, the email, the role, and the actions. It asks only for what the
// invite needs.
export const InviteContent = function InviteContent({
  prefixForIds,
  isRequired = false,
}: PropsForInviteContent) {
  return (
    <Fragment>
      <DialogHeader>
        <DialogTitle>{inviteWords.title}</DialogTitle>
        <DialogDescription>{inviteWords.description}</DialogDescription>
      </DialogHeader>
      <div className="grid gap-2">
        <Label for={`${prefixForIds}-email`}>{inviteWords.email}</Label>
        <Input
          id={`${prefixForIds}-email`}
          name="email"
          type="email"
          autoComplete="off"
          required={isRequired}
          placeholder={inviteWords.placeholder}
        />
      </div>
      <div className="grid gap-2">
        <Label for={`${prefixForIds}-role`}>{inviteWords.role}</Label>
        <NativeSelect
          id={`${prefixForIds}-role`}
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
    </Fragment>
  );
};
