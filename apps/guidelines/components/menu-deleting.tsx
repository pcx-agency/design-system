"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@pcx-agency/design-system/components/alert-dialog";
import {
  MenuItem,
  MenuSeparator,
  MenuShortcut,
} from "@pcx-agency/design-system/components/menu";
import { Fragment, useState } from "react";
import type { ReactNode } from "react";

import { deleteWords } from "./alert-dialog-data";
import { ExampleIconFolderOpen, ExampleIconTrash } from "./example-icons";
import {
  deletingLast,
  deletingRows,
  menuDeleting as example,
} from "./menu-data";
import { MenuShown } from "./menu-shown";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Row } from "./row";
import { Section } from "./section";
import { actionIcons } from "./story-marks";

// The icon of each row. The icons only decorate, so assistive technology skips them.
const icons: Record<(typeof deletingRows)[number]["key"], ReactNode> = {
  open: <ExampleIconFolderOpen />,
  share: <actionIcons.share />,
  duplicate: <actionIcons.duplicate />,
};

// The size of the box: the trigger, 8 pixels, and a panel of four rows of 40, a line of nine
// and 10 of padding and line. The rows of the Menu set it, as in the sections above.
const box = "h-[219px] w-56";

// A menu of a project with a row that deletes, shown open under its trigger. A press on that row
// never deletes at once: it opens an alert dialog that asks first, with the words of the Alert
// dialog page. What a person did last is read out beside the menu.
export const MenuDeleting = function MenuDeleting() {
  const [isAsking, setIsAsking] = useState(false);
  const [last, setLast] = useState<string>(readoutWords.none);

  return (
    <Section
      id="deleting"
      title="Deleting"
      text="A row that deletes stands last, under a line, in Digital Pink. A press on it opens an alert dialog that asks first. Open the menu and press it."
      head={
        <Readout label="Last action" className="mt-7">
          {last}
        </Readout>
      }>
      <ul className="dash-between">
        <Row
          width="panel"
          name={example.name}
          description={example.description}
          code={example.code}>
          <MenuShown trigger="Project" box={box}>
            {() => (
              <Fragment>
                {deletingRows.map((row) => (
                  <MenuItem
                    key={row.key}
                    aria-keyshortcuts={
                      "keysNamed" in row ? row.keysNamed : undefined
                    }
                    onClick={() => setLast(row.name)}>
                    {icons[row.key]}
                    {row.name}
                    {"keys" in row ? (
                      <MenuShortcut>{row.keys}</MenuShortcut>
                    ) : null}
                  </MenuItem>
                ))}
                <MenuSeparator />
                <MenuItem
                  variant="deleting"
                  aria-keyshortcuts={deletingLast.keysNamed}
                  onClick={() => setIsAsking(true)}>
                  <ExampleIconTrash />
                  {deletingLast.name}
                  <MenuShortcut>{deletingLast.keys}</MenuShortcut>
                </MenuItem>
              </Fragment>
            )}
          </MenuShown>
        </Row>
      </ul>
      <AlertDialog open={isAsking} onOpenChange={setIsAsking}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{deleteWords.title}</AlertDialogTitle>
            <AlertDialogDescription>
              {deleteWords.description}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setLast(deleteWords.kept)}>
              {deleteWords.cancel}
            </AlertDialogCancel>
            <AlertDialogAction
              color="digital-pink"
              onClick={() => setLast(deleteWords.deleted)}>
              {deleteWords.action}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Section>
  );
};
