import { Button } from "@pcx.agency/design-system/components/button";
import {
  PopUpClose,
  PopUpContent,
  PopUpDescription,
  PopUpHeader,
  PopUpTitle,
} from "@pcx.agency/design-system/components/pop-up";
import type { PopUpContentProps } from "@pcx.agency/design-system/components/pop-up";

import { popUpWords } from "./pop-up-data";

type PopUpSampleProps = Pick<
  PopUpContentProps,
  | "align"
  | "className"
  | "collisionAvoidance"
  | "container"
  | "initialFocus"
  | "side"
>;

// The share panel every example of the page opens: a title, a sentence on what sharing does,
// and two actions, the second one first in the ghost look and the main one last. Both close it.
// The actions stand 24 pixels under the words: the gap of the panel, and as much again.
export const PopUpSample = function PopUpSample(props: PopUpSampleProps) {
  return (
    <PopUpContent {...props}>
      <PopUpHeader>
        <PopUpTitle>{popUpWords.title}</PopUpTitle>
        <PopUpDescription>{popUpWords.description}</PopUpDescription>
      </PopUpHeader>
      <div className="flex justify-end gap-2 pt-3">
        <PopUpClose
          render={<Button variant="ghost" color="ink" size="small" />}>
          {popUpWords.close}
        </PopUpClose>
        <PopUpClose render={<Button size="small" />}>
          {popUpWords.copy}
        </PopUpClose>
      </div>
    </PopUpContent>
  );
};
