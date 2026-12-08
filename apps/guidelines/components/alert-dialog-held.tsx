"use client";

import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@pcx-agency/design-system/components/alert-dialog";
import { Dialog } from "@pcx-agency/design-system/components/dialog";

import { deleteWords } from "./alert-dialog-data";
import { focusHeld } from "./focus-held";
import { LayerHeld } from "./layer-held";

type PropsForAlertDialogHeld = {
  // The height of the box, as classes: the height of the dialog, so the guides touch it.
  height: string;
  // The focus outline held on the cancel, as the keyboard draws it.
  isFocused?: boolean;
};

// An alert dialog held open inside a box of the page, for a figure. Base UI's alert dialog
// root is always modal, so the picture stands under a Dialog root that is not modal: the popup,
// the title, the description and the close piece are the dialog's own objects, and the content
// reads the same modality, so it draws no scrim. Under that root a screen reader meets a plain
// dialog, and a press outside would close it, which is why the box is inert: it is a picture.
// The real alert dialog is on the page below, behind a trigger. The box is as wide as the
// dialog, and the dialog fills it: 448 pixels, or the box where a phone makes it narrower. Its
// two actions stay side by side, as on a wide screen, so the picture keeps its height on a
// phone. It has no positioner, so it needs no `stayInPlace`.
export const AlertDialogHeld = function AlertDialogHeld({
  height,
  isFocused = false,
}: PropsForAlertDialogHeld) {
  return (
    <LayerHeld className={`w-md ${height}`}>
      {(container) => (
        <Dialog open modal={false}>
          <AlertDialogContent
            container={container}
            initialFocus={false}
            className="absolute max-h-full w-full">
            <AlertDialogHeader>
              <AlertDialogTitle>{deleteWords.title}</AlertDialogTitle>
              <AlertDialogDescription>
                {deleteWords.description}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="flex-row justify-end">
              <AlertDialogCancel className={isFocused ? focusHeld : ""}>
                {deleteWords.cancel}
              </AlertDialogCancel>
              <AlertDialogAction color="digital-pink">
                {deleteWords.action}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </Dialog>
      )}
    </LayerHeld>
  );
};
