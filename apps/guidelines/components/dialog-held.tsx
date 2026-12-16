"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@pcx.agency/design-system/components/dialog";
import { Input } from "@pcx.agency/design-system/components/input";
import { Label } from "@pcx.agency/design-system/components/label";

import { exportWords, pageWords } from "./dialog-data";
import { focusHeld } from "./focus-held";
import { LayerHeld } from "./layer-held";

type PropsForDialogHeld = {
  // The dialog of the figure, which exports the project, or the one that adds a page, with
  // its field.
  kind: "export" | "page";
  // The height of the box, as classes: the height of the dialog, so the guides touch it.
  height: string;
  // The focus outline held on the field, as the keyboard draws it.
  isFocused?: boolean;
};

// A dialog held open inside a box of the page, for a picture: no scrim, no focus taken on
// load, no modal behavior. So it never covers the page, moves the page or traps the focus. The
// box is its container, as wide as the dialog, and the dialog fills it: 448 pixels, or the box
// where a phone makes it narrower. It has no positioner, so it needs no
// `stayInPlace`. It stands in the flow of its box, so the box is as tall as the dialog at every
// width, where its actions stack too.
export const DialogHeld = function DialogHeld({
  kind,
  height,
  isFocused = false,
}: PropsForDialogHeld) {
  const hasField = kind === "page";
  return (
    <LayerHeld className={`w-md ${height}`}>
      {(container) => (
        <Dialog open modal={false}>
          <DialogContent
            container={container}
            initialFocus={false}
            className="relative max-h-none w-full">
            <DialogHeader>
              <DialogTitle>
                {hasField ? pageWords.title : exportWords.title}
              </DialogTitle>
              <DialogDescription>
                {hasField ? pageWords.description : exportWords.description}
              </DialogDescription>
            </DialogHeader>
            {hasField ? (
              <div className="grid gap-2">
                <Label for={`held-page-${isFocused ? "focus" : "open"}`}>
                  {pageWords.label}
                </Label>
                <Input
                  id={`held-page-${isFocused ? "focus" : "open"}`}
                  readOnly
                  tabIndex={-1}
                  value={pageWords.value}
                  className={isFocused ? focusHeld : ""}
                />
              </div>
            ) : null}
            <DialogFooter>
              <Button variant="ghost" color="ink">
                {hasField ? pageWords.cancel : exportWords.cancel}
              </Button>
              <Button>{hasField ? pageWords.save : exportWords.action}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </LayerHeld>
  );
};
