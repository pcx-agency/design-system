import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@pcx.agency/design-system/components/alert-dialog";
import { Button } from "@pcx.agency/design-system/components/button";
import type { ReactNode } from "react";

import { deleteRows, deleteWords } from "./alert-dialog-data";
import { focusHeld } from "./focus-held";
import { Row } from "./row";
import { Section } from "./section";

// The three buttons of a deletion, drawn here the way the design system draws them: the
// trigger in the outline look, the cancel in the ghost look with the first focus held on it,
// and the action filled, all in Digital Pink but the cancel. Each fills its column, so the names
// stand in one line down the list. The trigger is live and opens the real alert dialog. The
// cancel and the action are pictures of the two buttons inside it, which their rows make inert.
const controls: Record<string, ReactNode> = {
  trigger: (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button variant="outline" color="digital-pink" className="w-full" />
        }>
        {deleteWords.trigger}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{deleteWords.title}</AlertDialogTitle>
          <AlertDialogDescription>
            {deleteWords.description}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{deleteWords.cancel}</AlertDialogCancel>
          <AlertDialogAction color="digital-pink">
            {deleteWords.action}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  cancel: (
    <Button variant="ghost" color="ink" className={`w-full ${focusHeld}`}>
      {deleteWords.cancel}
    </Button>
  ),
  action: (
    <Button color="digital-pink" className="w-full">
      {deleteWords.action}
    </Button>
  ),
};

export const AlertDialogDelete = function AlertDialogDelete() {
  return (
    <Section
      id="deleting"
      title="Deleting"
      text="A button that deletes is Digital Pink, and it stands in an alert dialog, which asks first. Three buttons take part, each in its own look.">
      <ul className="dash-between">
        {deleteRows.map((row) => (
          <Row
            key={row.key}
            width="large"
            name={row.name}
            description={row.description}
            code={row.code}
            isPicture={row.key !== "trigger"}>
            {controls[row.key]}
          </Row>
        ))}
      </ul>
    </Section>
  );
};
